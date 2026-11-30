# Pedido de venda

Nome: Fábio Costa de Souza Filho

Esta aplicação monta o resumo do pedido de venda com base nos dados que você preenche no formulário.
Antes de calcular tudo, ela verifica se o nome, o CPF, o produto, o preço e a quantidade estão corretos.
No resumo você vê o subtotal, o desconto, o frete, o valor total a pagar, a data de emissão e a data de vencimento.

## Como usar

Abra o arquivo index.html no navegador.
Preencha o nome do cliente, o CPF (no formato 000.000.000-00), o produto, o preço (ex.: R$ 34,99) e a quantidade.
Clique em Gerar pedido.
Se faltar algum campo, o CPF estiver errado ou a quantidade for zero ou negativa, aparece uma mensagem em vermelho e o pedido não é gerado.
Quando tudo estiver certo, o resumo mostra o nome do cliente em maiúsculas, o CPF, o produto, a quantidade, o subtotal, o desconto de 10% (se a quantidade for 10 ou mais), o frete (grátis a partir de R$ 200, senão R$ 15), o total a pagar e as datas de emissão e vencimento (hoje + 30 dias).