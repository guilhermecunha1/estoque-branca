const requests = [
    fetch('http://localhost:9432/stock-movements/exit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            fabric: '6b248b3115a33ff9e510b000',
            quantity: 20
        })
    }),

    fetch('http://localhost:9432/stock-movements/exit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            fabric: '6b248b3115a33ff9e510b000',
            quantity: 20
        })
    })
]

const responses = await Promise.all(requests)

for (const response of responses) {
    console.log(response.status, await response.json())
}