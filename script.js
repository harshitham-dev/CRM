
fetch('http://localhost:5000/api/customers')
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById('customer-list');
    data.forEach(cust => {
      const div = document.createElement('div');
      div.textContent = `${cust.name} - ${cust.company}`;
      list.appendChild(div);
    });
  });
