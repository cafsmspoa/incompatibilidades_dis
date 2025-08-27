# Incompatibilidades/Duplicidades na Dispensação — Consulta Rápida

Repositório pensado para apoiar profissionais **no balcão de dispensação**, com consulta rápida de **incompatibilidades** e **duplicidades terapêuticas** entre medicamentos do SUS.

## O que tem aqui
- `index.html`: aplicativo web simples (estático) para **buscar** medicamentos e visualizar pares de **incompatibilidade**/duplicidade.
- `data/incompatibilidades.csv`: base de dados em **CSV** (UTF-8). Você pode editar no Excel/LibreOffice/Google Sheets.
- `assets/style.css`: estilos.
- `scripts/app.js`: lógica de busca/filtragem.
- `LICENSE`: licença MIT.

## Como usar localmente
1. Baixe este repositório (ou o `.zip`).
2. Abra o arquivo `index.html` no navegador.
3. Use a barra de **Busca** para digitar o nome do medicamento e veja as possíveis incompatibilidades/duplicidades.

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub, por exemplo `incompat-dispensacao`.
2. Envie (commit/push) todos os arquivos da pasta deste projeto.
3. No GitHub, vá em **Settings → Pages** e selecione a branch `main` e a pasta `/ (root)`.
4. Acesse a URL informada pelo GitHub Pages. O app funcionará como um **site** com busca.

## Atualizando a base
- Edite `data/incompatibilidades.csv`. Mantenha os cabeçalhos iguais.
- Recarregue a página para refletir as alterações.

### Campos do CSV
- `codigo` — código do item (quando houver).
- `medicamento` — medicamento principal (consultado).
- `incomp_1` ... `incomp_5` — medicamentos incompatíveis/duplicidade (até 5 por linha; deixe vazio se não houver).

> **Atenção:** Este material é um apoio à decisão. Em caso de dúvida clínica, consulte protocolos e notas técnicas vigentes e faça avaliação caso a caso.

---
Conteúdo inicial derivado do material fornecido pela equipe (PDF interno). Ajuste/valide conforme protocolos locais antes de uso assistencial.