import { IEnvironment } from "../app/core/interfaces/environment.interface";
import { environmentBase } from "./environment.base";

export const environment: IEnvironment = {
  ...environmentBase,
  production: true
};
