# Graph booking API: Lambda Function URL (CI updates code/env; this creates the shell).

data "archive_file" "booking_api_placeholder" {
  type        = "zip"
  output_path = "${path.module}/booking_api_placeholder.zip"
  source {
    content  = <<-EOT
      export const handler = async () => ({
        statusCode: 503,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ error: "not_configured", message: "Booking API not deployed yet." }),
      });
    EOT
    filename = "index.mjs"
  }
}

resource "aws_iam_role" "booking_api" {
  name = "axiler-web-booking-api"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy_attachment" "booking_api_basic" {
  role       = aws_iam_role.booking_api.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_lambda_function" "booking_api" {
  function_name = "axiler-web-booking-api"
  role          = aws_iam_role.booking_api.arn
  handler       = "index.handler"
  runtime       = "nodejs22.x"
  architectures = ["arm64"]
  timeout       = 30
  memory_size   = 512

  filename         = data.archive_file.booking_api_placeholder.output_path
  source_code_hash = data.archive_file.booking_api_placeholder.output_base64sha256

  environment {
    variables = {
      NODE_ENV = "production"
    }
  }

  # CI owns code zip and MS/Turnstile env vars after first apply.
  lifecycle {
    ignore_changes = [filename, source_code_hash, environment]
  }
}

# CORS is applied in the Lambda handler (Access-Control-* + credentials).
# Do not also set Function URL cors{} - duplicate ACAO headers break browsers.
resource "aws_lambda_function_url" "booking_api" {
  function_name      = aws_lambda_function.booking_api.function_name
  authorization_type = "NONE"
}

resource "aws_lambda_permission" "booking_api_url" {
  statement_id           = "FunctionURLAllowPublicAccess"
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.booking_api.function_name
  principal              = "*"
  function_url_auth_type = "NONE"
}

# Function URL auth NONE still requires InvokeFunction on the resource policy.
resource "aws_lambda_permission" "booking_api_invoke" {
  statement_id  = "FunctionURLAllowInvokeFunction"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.booking_api.function_name
  principal     = "*"
}

resource "aws_iam_role_policy" "deploy_booking_api" {
  name = "axiler-web-deploy-booking-api"
  role = aws_iam_role.deploy.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid    = "BookingApiDeploy"
      Effect = "Allow"
      Action = [
        "lambda:UpdateFunctionCode",
        "lambda:UpdateFunctionConfiguration",
        "lambda:GetFunctionUrlConfig",
        "lambda:GetFunction",
        "lambda:GetFunctionConfiguration",
      ]
      Resource = [aws_lambda_function.booking_api.arn]
    }]
  })
}

output "booking_api_function_name" {
  value = aws_lambda_function.booking_api.function_name
}

output "booking_api_url" {
  description = "Function URL origin; clients append /api/booking."
  value       = aws_lambda_function_url.booking_api.function_url
}
