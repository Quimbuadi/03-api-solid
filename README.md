# APP

GymPass style app

## RFs (Requisitos funcionais)

- [✔] Deve ser possivel se cadastrar;
- [ ] Deve ser possivel se autenticar;
- [ ] Deve ser possivel obter o perfil de um usuario logado;
- [ ] Deve ser possivel obter o numero de check-ins realizados pelo usuario logado;
- [ ] Deve ser possivel o usuario obter seu historico de check-ins;
- [ ] Deve ser possivel o usuario buscar academias proximas;
- [ ] Deve ser possivel o usuario buscar academias pelo nome;
- [ ] Deve ser possivel o usuario realizar check-in em uma academia;
- [ ] Deve ser possivel validar o check-in de um usuario;
- [ ] Deve ser possivel cadastrar uma academia;

## RNs (Regras de negocio)

- [✔] O usuario nao deve se cadastrar com um e-mail dupliacado;
- [ ] O usuario nao deve fazer check-in duas vezes no mesmo dia;
- [ ] O usuario nao deve fazer check-in se tiver distante (100m) da academia;
- [ ] O Check-in so pode ser validado ate 20 minutos apos criado;
- [ ] O check-in so pode ser validado por um administrador;
- [ ] A academia so pode ser cadastrada por um administrador;

## RNFs (Requisitos nao-funcionais)

- [✔] A senha do usuario precisa estar criptografada;
- [✔] Os dados da aplicacao precisam estar persistidos em um banco PostgreSQL;
- [ ] Todas listas de dados precisam estar paginadas com 20 itens por pagina;
- [ ] O usuario deve ser identificado por um JWT (JSON WEB TOKEN);