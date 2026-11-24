(()=>{
  interface Client {
    name: string,
    age?: number,
    address?: Address
  }

  interface Address {
    city: string,
    id: number,
    zip: string
  }

  const client:Client = {
    name: "Diego",
    age: 1234567889,
    address: {
      city: "Bogotá",
      id: 1234,
      zip: "ABC 123"
    }
  }

  console.log(client);
  
})()