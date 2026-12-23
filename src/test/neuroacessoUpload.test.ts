import { describe, expect, it } from "vitest";
import { novoAnexoNeuroacesso } from "../../supabase/functions/_shared/neuroacesso-upload";

describe("public questionnaire upload isolation", () => {
  it("always places files in a fresh authorized path, not a visitor's chosen directory", () => {
    expect(novoAnexoNeuroacesso("../../outro/arquivo.pdf", "request-1"))
      .toBe("respostas/request-1-.._.._outro_arquivo.pdf");
  });
  it("cannot collide with another visitor's file of the same name", () => {
    expect(novoAnexoNeuroacesso("arquivo.pdf", "request-1"))
      .not.toBe(novoAnexoNeuroacesso("arquivo.pdf", "request-2"));
  });
});