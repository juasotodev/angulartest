# Usa la imagen oficial de SonarQube
FROM sonarqube:lts

# Expon el puerto 9000
EXPOSE 9000

# Ejecuta SonarQube (esto se maneja automáticamente por la imagen base)
CMD ["bin/run.sh"]
