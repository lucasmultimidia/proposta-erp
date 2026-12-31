# Site da proposta de ERP

Site estático em `site/`, sem etapa de build.

## Ver localmente

```bash
python3 -m http.server 8000 -d site
```

## Publicar

1. Crie um repositório no GitHub e envie este projeto para a branch `main`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. Cada push na `main` publica a pasta `site/`.

## Contato

Preencha `whatsapp` e/ou `email` no começo de `site/script.js`.

O site publicado é público, inclusive os valores da proposta.
