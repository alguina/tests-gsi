import { describe, expect, it } from "vitest";
import {
  buildOfficialTopicTestHref,
  parseOfficialTopicParam,
} from "../officialTopicSelection";

describe("parseOfficialTopicParam", () => {
  it("keeps the single-topic link working", () => {
    expect(parseOfficialTopicParam("I.1")).toEqual(["I.1"]);
  });

  it("accepts several topics separated by commas", () => {
    expect(parseOfficialTopicParam("I.1,II.3")).toEqual(["I.1", "II.3"]);
    expect(parseOfficialTopicParam(" I.1 , II.3 ")).toEqual(["I.1", "II.3"]);
  });

  it("accepts the repeated parameter", () => {
    expect(parseOfficialTopicParam(["I.1", "II.3,III.1"])).toEqual([
      "I.1",
      "II.3",
      "III.1",
    ]);
  });

  it("drops duplicates and unknown topics", () => {
    expect(parseOfficialTopicParam("I.1,I.1,IX.9,II.3")).toEqual(["I.1", "II.3"]);
  });

  it("returns an empty selection when nothing valid is left", () => {
    expect(parseOfficialTopicParam(undefined)).toEqual([]);
    expect(parseOfficialTopicParam("")).toEqual([]);
    expect(parseOfficialTopicParam(",,")).toEqual([]);
    expect(parseOfficialTopicParam("sin_asignar")).toEqual([]);
  });
});

describe("buildOfficialTopicTestHref", () => {
  it("keeps the existing single-topic URL shape", () => {
    expect(buildOfficialTopicTestHref(["I.1"], 10)).toBe(
      "/test?mode=official-topic&topic=I.1&count=10",
    );
  });

  it("joins several topics in the same topic parameter", () => {
    expect(buildOfficialTopicTestHref(["I.1", "II.3"], 25)).toBe(
      "/test?mode=official-topic&topic=I.1%2CII.3&count=25",
    );
  });
});
