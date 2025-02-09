import { DateProvider } from "../../application/providers/date-provider";

export class RealDateProvider implements DateProvider {
  now() {
    return new Date();
  }
}
