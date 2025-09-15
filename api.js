

async function GetData(APIToken) {
    // const APIToken = '0d2fb9a0eb5bc310e2790669da1c26560ec7f22c096d918454c5036fec008c01';

    try {
        const response = await fetch(
            'https://api.furrycons.cn/v1/event/list?pageSize=1000',
            {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: APIToken,
                    'User-Agent': 'WikiFurEventListAutoFill/1.1 (www.xiedada.net)',
                },
            }
        );

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        return await response.json();
    } catch (error) {
        console.error('API请求失败:', error);
        throw error;
    }
}

function main() {
    GetData('0d2fb9a0eb5bc310e2790669da1c26560ec7f22c096d918454c5036fec008c01')
        .then(data => {
            console.log("Successfully obtained data: ", data['data'].length);
        })
        .catch(error => {
            console.log(error);
        });

}

if (require.main===module){
    main();
}