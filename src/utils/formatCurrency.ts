export const numberToCurrency = (value: number) => {
    if(!value) {
        return 'R$ 0,00'
    };
  
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: 2,
      style: 'currency',
      currency: 'BRL',
    };
  
    const result = new Intl.NumberFormat('pt-BR', options).format(value);
  
    return result;
}

const currencyToNumber = (value: string) => {
    value = value.replace(/\D/g, "");
  
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: 2,
      style: 'currency',
      currency: 'BRL',
    };
  
    const result = new Intl.NumberFormat('pt-BR', options).format(Number(value) / 100);
  
    return result;
}