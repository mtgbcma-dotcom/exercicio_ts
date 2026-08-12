# Exercício TypeScript

Projeto corrigido para publicação na Vercel.

## Funções pedidas

```typescript
function multiplicar(numero1: number, numero2: number): number {
    return numero1 * numero2;
}

function saudar(nome: string): string {
    return "Olá " + nome;
}
```

## Build

```bash
npm install
npm run build
```

O TypeScript é compilado diretamente para:

```text
public/main.js
```

## Vercel

O projeto já possui `vercel.json` com:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "public"
}
```

## Branch

```text
exercicio_ts
```
