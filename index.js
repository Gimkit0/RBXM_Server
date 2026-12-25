/*
https://your.websitehere.com/assets/ASSET_ID_GOES_HERE
*/

const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 16802;

const API_KEY = "W3HudgxJsUi4/eT5Id+FzF7IHGDc/vv69j1zmhrkwWtOtpSXZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaGRXUWlPaUpTYjJKc2IzaEpiblJsY201aGJDSXNJbWx6Y3lJNklrTnNiM1ZrUVhWMGFHVnVkR2xqWVhScGIyNVRaWEoyYVdObElpd2lZbUZ6WlVGd2FVdGxlU0k2SWxjelNIVmtaM2hLYzFWcE5DOWxWRFZKWkN0R2VrWTNTVWhIUkdNdmRuWTJPV294ZW0xb2NtdDNWM1JQZEhCVFdDSXNJbTkzYm1WeVNXUWlPaUkwT0RjeU5qQTFPRFE1SWl3aVpYaHdJam94TnprM09EYzROekV4TENKcFlYUWlPakUzT1RjNE56VXhNVEVzSW01aVppSTZNVGM1TnpnM05URXhNWDAuSlFabU5xLUJrM0UtNWdrSVVvTzJjSUtkWlhNZlY2WXM5UUpwYTl2a1ZfZk9RZXFhemd3cE55R0Q5NjhMNFM4TUVjbEUtSHVZWC1TZGZsMldPbjlvY0dJTmxtNFlYMDNXOXFOaV9XeHR1Wi1pbkYwd0NTd05ySjFRMVg0S2pzNjI2dklLaXJLSzNsci1aLTZUUUZneG8tc2RXQTA5RFROMndOanExcGxBcEsxc1VQUHVCRnFLdHFURGNqSm9ieFRKRjQ0bGRIZGVZRi1iQUowTnhmRnp4ZDNGRk9FXzhQS0dyQVNFMGcxaG9lRWI0clRxY3pXeWVuSWRCblZNcU5GeHJac0M0RVNCZlV3ZU1CWjBKTDVtNXFqRThBUVQ1VklaZXIzRDVkbVRzMUNVaklTOTRYVWRTWVJ2TmtnRWxnUXZKMVcyZDFWbXdmVXM2V2gydDUwbXl3";

app.get('/assets/:id', async (req, res) => {
    const id = req.params.id;
    if (!/^\d+$/.test(id)) {return res.status(400).json({error: 'Invalid asset ID'});}
    if (!API_KEY) {return res.status(500).json({error: 'Missing ROBLOX_API_KEY environment variable'});}

    try {
        const assetInfo = await axios.get(`https://apis.roblox.com/asset-delivery-api/v1/assetId/${id}`, {headers: {'x-api-key': API_KEY}});
        const location = assetInfo.data.location;
        if (!location) { return res.status(502).json({error: 'Roblox did not return an asset download URL'}); }
        const asset = await axios.get(location, { responseType: 'arraybuffer' });
        return res.status(200).set({
            'Content-Type': 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${id}.rbxm"`
        }).send(Buffer.from(asset.data));
    } catch (error) {
        console.error('Roblox Asset Error:', error.response?.data || error.message);
        return res.status(error.response?.status || 500).json({
            error: 'Failed to fetch Roblox asset',
            message: error.response?.data || error.message
        });
    }
});

app.get('/', (req, res) => { res.json({status: 'OK', service: 'Roblox Asset Proxy'}); });
app.listen(PORT, '0.0.0.0', () => { console.log(`Proxy running on port ${PORT}`); });
