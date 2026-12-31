import { expect, it } from "vitest";
import { timeUntil, wedding } from "@/lib/wedding";

it("counts down to Hast Melap at 4:45 PM Mumbai time on 2 February 2027", () => {
  const dayBefore = Date.parse("2027-02-01T15:44:30+05:30");
  expect(timeUntil(wedding.hastMelapAt, dayBefore)).toEqual({
    days: 1,
    hours: 1,
    minutes: 0,
    seconds: 30,
  });
  expect(timeUntil(wedding.hastMelapAt, Date.parse("2027-02-02T16:45:00+05:30"))).toBeNull();
});
