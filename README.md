<div align="center">
  <img src="https://github.com/user-attachments/assets/687f794b-2f8f-477b-a8f9-dd31288c6328" alt="Capa do Repositório">
</div>

<h1 align="center"> Exemplos Práticos sobre o que é uma API </h1>

### O que é uma API?

APIs, ou Interfaces de Programação de Aplicações, são tecnologias que permitem que diferentes sistemas e aplicações se comuniquem e compartilhem dados de forma eficiente.

<hr>

### Por que usar uma API?

Para você entender melhor o assunto, vou citar dois exemplos que me ajudaram a compreender o conceito de API e como ela pode ser útil na prática.

 - **Exemplo 1: Calcular o frete em uma loja online**

> Imagine que você está navegando em uma loja online, como a Sam's Club, e encontra um produto interessante. Antes de finalizar a compra, você precisa saber quanto custará o frete até sua casa. Para isso, você informa seu CEP e clica no botão para calcular o frete. E se eu te dissesse que essa simples ação de informar seu CEP e verificar o valor está relacionada ao uso de uma API?

Seria inviável para a loja manter um banco de dados com todos os endereços e CEPs do Brasil e criar uma lógica complexa para calcular o frete. As APIs oferecem um serviço terceirizado eficiente que realiza essas tarefas, permitindo que a loja se concentre em outras áreas do negócio.

 - **Exemplo 2: Criando um serviço de streaming**

> Vamos supor que você queira criar sua própria plataforma de streaming, como a Netflix, por exemplo. Além de desenvolver a plataforma, você precisaria coletar informações sobre um milhão de filmes e séries, como capas, sinopses, notas, informações dos atores, do diretor e muito mais.

De onde você tiraria tudo isso? Você realmente vai baixar foto por foto e informação por informação para armazenar no seu banco de dados? Primeiro, isso daria um trabalho gigantesco e, segundo, você passaria mais tempo pesquisando do que programando. Conseguiu entender melhor o problema? É assim que surge a necessidade do uso de APIs.

<hr>

### Como funciona uma API?

<div align="center">
  <img src="https://github.com/user-attachments/assets/59c67920-5cf5-4a70-b5b2-37316d852c63" alt="Explicação da API">
</div>

### 1. Sistema A (Cliente):

O Sistema A é responsável por fazer a solicitação, criando uma requisição (request) para obter informações ou serviços, como dados sobre um produto ou informações meteorológicas. Em termos simples, o Sistema A faz uma pergunta à API.

### 2. API:

A API atua como uma ponte entre o Sistema A e o Sistema B, recebendo requisições do Sistema A e encaminhando-as para o Sistema B, além de receber as respostas do Sistema B e enviá-las de volta ao Sistema A. Em resumo, a API facilita a comunicação entre o cliente e o servidor.

### 3. Sistema B (Servidor):

O Sistema B é o servidor que recebe a solicitação da API, processa o pedido, busca as informações necessárias e cria uma resposta, que é então enviada de volta para a API e transmitida ao Sistema A. Portanto, o Sistema B responde à pergunta feita pelo Sistema A por meio da API.

<hr>

### Quais são os tipos de API?

<div align="center">
  <img src="https://github.com/user-attachments/assets/e4b755f1-0db7-42c7-b888-bfed5b4787e0" alt="Tipos de API">
</div>

**1. SOAP (Simple Object Access Protocol):**  
Um protocolo baseado em XML que opera via HTTP e SMTP. É robusto, fornece padrões rigorosos e inclui extensões de segurança.  
  - **Prós:** Seguro, extensível, com suporte a transações ACID  
  - **Contras:** Pesado, verboso e complexo  

**2. REST (Representational State Transfer):**  
Um estilo de arquitetura que utiliza padrões web existentes, incluindo HTTP. Baseia-se em métodos padrão (GET, POST, PUT, DELETE) e códigos de status.  
  - **Prós:** Simples, escalável, fácil de integrar e usar  
  - **Contras:** Não possui um padrão rigoroso; as implementações podem variar  

**3. GraphQL:**  
Uma linguagem de consulta para APIs. Permite que os clientes solicitem apenas os dados de que precisam.  
  - **Prós:** Flexível, evita sobrecarga e subutilização de dados, otimizado para dispositivos móveis  
  - **Contras:** Curva de aprendizado mais íngreme, maior complexidade na implementação  

**4. gRPC:**  
Baseado em HTTP/2 e desenvolvido pelo Google, utiliza Protocol Buffers como linguagem de interface.  
  - **Prós:** Rápido, suporte para streaming bidirecional, agnóstico à linguagem  
  - **Contras:** Menos amigável para navegadores e redes restritivas  

**5. WebSocket:**  
Permite comunicação bidirecional entre cliente e servidor, sendo útil para aplicações em tempo real.  
  - **Prós:** Comunicação em tempo real, eficiente no uso de dados  
  - **Contras:** Maior complexidade na configuração e no gerenciamento de conexões  

**6. Webhook:**  
Um método para um aplicativo enviar informações em tempo real para outro assim que um evento ocorre.  
  - **Prós:** Tempo real, orientado a eventos, reduz a necessidade de consultas constantes  
  - **Contras:** Desafios de segurança e gerenciamento de grandes volumes de eventos  

**7. MQTT (Message Queuing Telemetry Transport):**  
Um protocolo de mensagens leve, ideal para dispositivos de baixa potência em redes potencialmente instáveis.  
  - **Prós:** Leve, ideal para IoT, eficiente em redes com baixa largura de banda  
  - **Contras:** Menos recursos de segurança nativos  

**8. AMQP (Advanced Message Queuing Protocol):**  
Um protocolo de mensagens focado em comunicação intermediada por brokers.  
  - **Prós:** Flexível, confiável, orientado a mensagens  
  - **Contras:** Mais complexo, com maior sobrecarga devido à flexibilidade  

> **Observação:**  
Não existe uma abordagem única para todos os casos quando se trata de APIs. O melhor método depende do problema específico, do ambiente e dos requisitos do sistema. Cada estilo possui pontos fortes, e a escolha correta depende do contexto.
