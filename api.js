// Copyright (c) 2025 Xie Youtian. All Rights Reserved.
// 
// This source code is protected under international copyright law.  All rights
// reserved and protected by the copyright holders.
// This file is confidential and only available to authorized individuals with the
// permission of the copyright holders.  If you encounter this file and do not have
// permission, please contact the copyright holders and delete this file.
//
// Obtain data from FurryEventChina site.

require('dotenv').config();

async function GetData(APIToken) {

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

module.exports = { GetData };

function main() {
    GetData(process.env.FEC_API_KEY)
        .then(data => {
            console.log("成功从FEC获取数据，一共", data['data'].length, "条。");
        })
        .catch(error => {
            console.log(error);
        });

}

if (require.main===module){
    main();
}