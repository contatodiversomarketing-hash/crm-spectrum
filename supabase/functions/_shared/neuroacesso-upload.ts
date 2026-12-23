// Never accept a destination from a visitor: each authorization is for one new object.
export function novoAnexoNeuroacesso(nome: string, id: string): string {
  return `respostas/${id}-${nome.replace(/[^\w.-]/g, "_").slice(-160)}`;
}