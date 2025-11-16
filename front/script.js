paypal.Buttons({
  createOrder: async () => {
    return fetch('http://localhost:3000/paypal/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ total: '19.99' }),
    })
      .then(res => res.json())
      .then(data => data.id);
  },

  onApprove: async (data) => {
    return fetch(`http://localhost:3000/paypal/capture/${data.orderID}`, {
      method: 'POST'
    })
      .then(res => res.json())
      .then(details => console.log(details));
  }
}).render('#paypal-button-container');
