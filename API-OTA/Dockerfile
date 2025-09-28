# Imagem base
FROM node:18

# Criar diretório da app
WORKDIR /app

# Copiar arquivos
COPY package.json ./
RUN npm install

# Copiar restante do projeto
COPY . .

# Expor porta da API
EXPOSE 3000

# Comando para rodar a API
CMD ["npm", "start"]
