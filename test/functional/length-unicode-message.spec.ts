import { Length, validate } from "../../src/index";

describe("Length message with astral characters", () => {
  class Model { @Length(2, 3) name = "\u{1F600}"; }
  it("uses code point length for the shorter message", async () => {
    const errors = await validate(new Model());
    expect(errors[0].constraints).toEqual({ isLength: "name must be longer than or equal to 2 characters" });
  });
});
