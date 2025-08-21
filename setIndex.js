// "items" contém todas as linhas lidas da planilha (cada item = uma linha)
let lastId = 0;

for (const item of items) {
  const idStr = String(item.json.ID_message);
  const idNum = parseInt(idStr, 10);

  if (!isNaN(idNum) && idNum > lastId) {
    lastId = idNum;
  }
}

// soma +1 ao maior ID encontrado
const newIdNum = lastId + 1;

// formata com 6 dígitos, preenchendo com zero à esquerda
const newIdFormatted = String(newIdNum).padStart(6, '0');

// retorna como output do node
return [
  {
    json: {
      newId: newIdFormatted
    }
  }
];
