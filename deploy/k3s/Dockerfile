FROM nginxinc/nginx-unprivileged:stable-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
LABEL org.opencontainers.image.source="https://github.com/cosmemilton/lavini-ui"
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist-catalogo/ /srv/lavini-ui/
EXPOSE 8080
USER 101:101