interface IViaCepResponse {
    cep: string;
    logradouro: string;
    complemento: string;
    unidade: string;
    bairro: string;
    localidade: string;
    uf: string;
    ibge: string;
    gia: string;
    ddd: string;
    siafi: string;
  }

interface IReturnFetchAddress {
    address: string;
    city: string;
    state: string
}
  
export const fetchAddressFromCep = async (cep: string): Promise<IReturnFetchAddress | null> => {
    try {
        const response = 
            await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!response.ok) {
            throw new Error('Erro na resposta da API');
        }

        const data: IViaCepResponse = await response.json();
        const addressObject = {
            address: `${data.logradouro}, ${data.bairro}`,
            city: data.localidade,
            state: data.uf
        };

        return addressObject;

    } catch (error) {
        console.log('Erro ao buscar o cep informado');
        
        return null;
    }
}