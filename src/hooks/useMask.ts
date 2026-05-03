import { FormEvent } from "react";

export const useMasks = (event: FormEvent<HTMLInputElement>) => {
  const { name } = event.currentTarget;
  let { value } = event.currentTarget;

  if (name === "cpf") {   
    
    value = value?.replace(/\D/g, "");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1-$2");

    return (event.currentTarget.value = value);

  } else if (name === 'address.zip'){

    value = value.replace(/\D/g, '');
    value = value.replace(/(\d{5})(\d)/, '$1-$2');

    return (event.currentTarget.value = value);

  } else  if (name === 'cost') {    

    value = value.replace(/[^\d,]/g, "");
    value = formatCurrency(value);

    return (event.currentTarget.value = value);

  } else if (name === "telephone") {

    const input = event.currentTarget;
    const { value } = input;
    const cleaned = value.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);

    if (match) {
      input.value = "(" + match[1] + ") " + match[2] + "-" + match[3];
    } else {
      input.value = cleaned;
    }
  }
} 

const formatCurrency = (value: string) => {
    value = value.replace(/\D/g, "");
  
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: 2,
      style: 'currency',
      currency: 'BRL',
    };
  
    const result = new Intl.NumberFormat('pt-BR', options).format(Number(value) / 100);
  
    return result;
  }