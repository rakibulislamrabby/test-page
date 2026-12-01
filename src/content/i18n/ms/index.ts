import type { LocaleOverlays } from "../types";
import { company } from "./company";
import { events } from "./events";
import { partners } from "./partners";
import { products } from "./products";
import { resolve } from "./resolve";
import { solutions } from "./solutions";

export const overlays: LocaleOverlays = { products, solutions, events, resolve, company, partners };
