# Astrolens UI (DataHub Frontend) - Guia de Onboarding

Bem-vindo ao projeto de customização do DataHub para o **Astrolens**!

Este guia foi criado para integrar novos desenvolvedores ao projeto, explicando as decisões arquiteturais da Prova de Conceito (POC) e o passo a passo para rodar e testar o ambiente na sua máquina local.

---

##  0. Obtendo o Repositório (O Fork do Astrolens)

Sim, do ponto de vista do Controle de Versão (Git), nós mantemos um **Fork interno** do repositório oficial do DataHub (`acryldata/datahub`). 

> [!NOTE]
> **Estado Atual do Repositório:** Devido a restrições de permissão momentâneas, o código está hospedado no fork pessoal do Tales. O objetivo final é transferi-lo para a organização oficial `Hotmart-Org`.

Para começar, clone o repositório onde a POC está sendo desenvolvida:

```bash
# URL Atual (Personal Fork)
git clone git@github.com:taleshabib-hotmart/astrolens.git

# URL Futura
# git clone git@github.com:Hotmart-Org/astrolens.git

cd astrolens
```

### 🔁 Mantendo o Código Atualizado (Upstream)

Para que possamos trazer as novidades oficiais do DataHub sem quebrar nossas customizações, precisamos configurar o repositório original como `upstream`.

1. **Adicione o remote original:**
```bash
git remote add upstream https://github.com/acryldata/datahub.git
```

2. **Sincronize as novidades:**
Sempre que precisar atualizar o núcleo do DataHub no seu ambiente:
```bash
git fetch upstream
git merge upstream/master
```
*Como vamos isolar nossas mudanças na pasta `datahub-web-react/src/astrolens-plugins`, os conflitos serão mínimos.*

---

## 🏗️ 1. Arquitetura do Projeto (Soft Fork)

Para evitar dores de cabeça gigantescas (Merge Conflicts) ao sincronizarmos o nosso Fork com os updates (releases) oficias do DataHub original no futuro, **nós não alteramos o código-fonte principal dos componentes originais React.**

Nossa arquitetura usa o padrão de **Plugin / Tema**. Toda a lógica customizada do Astrolens (alteração de títulos, logos, cores e novos componentes) vive isolada no seguinte diretório:

📂 `datahub-web-react/src/astrolens-plugins/`

**Como funciona a Injeção?**
A única alteração que fazemos fora da nossa pasta é mudar a configuração do arquivo de temas raiz (`src/conf/theme/themes.ts`) e ajustar algumas tags JSX no arquivo de layout (Ex: `NavBarHeader.tsx`), fazendo com que toda a aplicação central obedeça às regras que escrevemos nos plugins do Astrolens.

---

## 🛠️ 2. Pré-requisitos da Máquina

Antes de compilar o projeto, garanta que sua máquina possui as ferramentas exatamente nestas versões:

1. **Docker Desktop**: Essencial para rodar o backend local mockado.
2. **Java 17 (OpenJDK)**: Necessário para rodar os scripts de build do Gradle.
   * *⚠️ Ambiente Corporativo (Zscaler):* Se estiver na rede da Hotmart, siga o tutorial interno de segurança para injetar o certificado da VPN no `cacerts` do seu Java, caso contrário o servidor do DataHub se recusará a baixar dependências. [Acesse o Tutorial do Zscaler aqui](https://sites.google.com/hotmart.com/cybersecurity-en/zscalerqa#h.8l23tq39zyz5).
3. **Python 3.10**: Necessário para execução de alguns scripts locais do repositório.
4. **Yarn**: Gerenciador de dependências do Frontend.

---

## 🚀 3. Passo a Passo Completo (Setup Local)

### Passo 1: Subir o Backend Mockado (Infraestrutura)
Para não ter problemas de sessão e Proxy SSL com o Okta de Staging, você deve rodar todo o ecossistema (MySQL, Kafka, GMS, etc) no seu computador.
Abra o terminal na raiz do projeto (`astrolens/`) e rode:
```bash
./gradlew quickstart
```
*Isso vai baixar todas as imagens Docker. A primeira vez que rodar vai demorar bastante. Verifique no comando `docker ps` se os containers estão "Healthy".*

### Passo 2: Rodar o Frontend React (Modo Desenvolvimento / Vite)
Com a infra rodando pelo Docker, você vai desenvolver a interface localmente usando Hot-Reload (Vite).
Navegue até a pasta do Frontend:
```bash
cd datahub-web-react/
yarn install
yarn start
```
*Acesse `http://localhost:3000` no seu navegador. Agora qualquer alteração salva na aba do VSCode vai aparecer imediatamente na tela.*

---

## 📦 4. Como Buildar e Validar a Imagem Docker (Produção)

Quando você for fazer um `Deploy`, não usamos o `yarn start`. É essencial empacotar suas customizações do React na imagem oficial final, da mesma maneira que ela rodará no servidor (Staging / K8s).

**1. Gerar a Imagem Docker (na raiz do projeto):**
```bash
./gradlew :datahub-frontend:docker
```
Isso criará uma imagem local chamada `acryldata/datahub-frontend-react:v54088ec-SNAPSHOT`.

**2. Testar a Imagem na Máquina (Docker Run):**
Mesmo buildando com sucesso, suba o container e acesse-o via porta `9005` conectando-o no backend que você já ligou no Passo 1:
```bash
docker run -p 9005:9002 --network datahub_network -e DATAHUB_SECRET=YouKnowNothing -e DATAHUB_APP_VERSION=v1 -e DATAHUB_GMS_HOST=datahub-gms -e DATAHUB_GMS_PORT=8080 astrolens-frontend-react:v1
```
*Acesse `http://localhost:9005`. Se o Astrolens estiver igual ao que você testou porta 3000 (sem quebras de CSS), o build está validado.*

**3. Enviar a Imagem para o Servidor (DevOps Handoff):**
Após validar a imagem com sucesso, alterne o apelido da imagem (Tag) para a URL corporativa da Hotmart e a versione:
```bash
docker tag acryldata/datahub-frontend-react:v54088ec-SNAPSHOT registry.hotmart.com/astrolens/frontend:v1
docker push registry.hotmart.com/astrolens/frontend:v1
```
Por fim, avise o time de Infraestrutura para atualizar o arquivo do Helm Chart (`values.yaml`) de Staging para puxar essa nova URL `registry... /frontend:v1`.
