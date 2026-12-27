import { ValidationUtils } from "../../src/validation/ValidationUtils";

describe("replaceMessageSpecialTokens", () => {
  it("does not reinterpret substituted constraint text", () => {
    const result = ValidationUtils.replaceMessageSpecialTokens("$constraint1 $constraint2", {
      value: "x", constraints: ["$constraint2", "SECOND"], targetName: "T", object: {}, property: "p",
    } as any);
    expect(result).toBe("$constraint2 SECOND");
  });
});
