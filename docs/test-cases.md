# Cenários de Teste - Busca Blog do Agi

## Objetivo
Validar a funcionalidade de busca do blog, garantindo que os resultados sejam exibidos corretamente e que o sistema trate cenários negativos.

---

## Cenário 1 - Busca com termo válido
**Prioridade:** Alta

**Dado** que o usuário acessa o blog  
**Quando** realiza uma busca com um termo válido  
**Então** deve visualizar uma lista de resultados relevantes  

---

## Cenário 2 - Busca sem resultados
**Prioridade:** Alta

**Dado** que o usuário realiza uma busca  
**Quando** o termo não existe  
**Então** o sistema deve informar que não há resultados  

---

## Cenário 3 - Busca vazia
**Prioridade:** Média

**Dado** que o usuário acessa a busca  
**Quando** não digita nenhum termo  
**Então** o sistema deve tratar corretamente a ação  