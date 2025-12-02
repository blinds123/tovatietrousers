const POOL_API = 'https://simpleswap-automation-1.onrender.com';

exports.handler = async (event) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { amountUSD } = JSON.parse(event.body || '{}');

    if (!amountUSD || ![19, 29, 59].includes(amountUSD)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid amount. Must be 19, 29, or 59.' })
      };
    }

    // Call the pool API
    const response = await fetch(`${POOL_API}/buy-now`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amountUSD })
    });

    const data = await response.json();

    if (data.success && data.exchangeUrl) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          success: true,
          exchangeUrl: data.exchangeUrl,
          amount: amountUSD
        })
      };
    } else {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          success: false,
          error: data.error || 'Failed to get exchange URL'
        })
      };
    }
  } catch (error) {
    console.error('Error processing order:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Internal server error'
      })
    };
  }
};
