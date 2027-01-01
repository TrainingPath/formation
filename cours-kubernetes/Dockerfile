# La billetterie, dans une image. Une version : docker build --build-arg VERSION=1.0 -t billetterie:1.0 .
FROM node:24-alpine
ARG VERSION=1.0
ENV VERSION=$VERSION
WORKDIR /app
COPY billetterie.mjs .
USER node
EXPOSE 8080
CMD ["node", "billetterie.mjs"]
