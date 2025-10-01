// Copyright (c) 2025 Xie Youtian. All Rights Reserved.
// 
// This source code is protected under international copyright law.  All rights
// reserved and protected by the copyright holders.
// This file is confidential and only available to authorized individuals with the
// permission of the copyright holders.  If you encounter this file and do not have
// permission, please contact the copyright holders and delete this file.
//
// Getting full city names.
// A bit complex, as it concerns administrative divisions and regional differences.

function FullCityName(cityName) {
    const taiwanProvinceCitiesSC = require('./twprovince.json');
    const { data, province, city, area, town } = require('province-city-china/data');

    // 直辖市和特别行政区
    const MUNICIPALITY_AND_SAR = [
        "11", // 北京市/Beijing
        "12", // 天津市/Tianjin
        "31", // 上海市/Shanghai
        "50", // 重庆市/Chongqing
        "81", // 香港特别行政区/Hong Kong SAR
        "82"  // 澳门特别行政区/Macao SAR/RAE de Macau
              // （真的会有主办方想不开跑澳门办活动吗）
    ];

    // 优先匹配地级市，希望这个字段里面，“吉林”指吉林市而非吉林省😂
    const mainlandCity = city.find(c => c.name.startsWith(cityName));
    if (mainlandCity) {
        const mainlandCityProvince = province.find(p => p.province.startsWith(mainlandCity.province));
        return `${mainlandCityProvince.name} ${mainlandCity.name}`;
    }

    // 匹配区、县、县级市
    const mainlandCounty = area.find(a => a.name.startsWith(cityName));
    if (mainlandCounty) {
        if (mainlandCounty.city === "90" || MUNICIPALITY_AND_SAR.includes(mainlandCounty.province))
            return `${province.find(p => p.province === mainlandCounty.province).name} ${mainlandCounty.name}`;
        else
            return `${province.find(p => p.province === mainlandCounty.province).name} ${city.find(c => c.city === mainlandCounty.city && c.province === mainlandCounty.province).name} ${mainlandCounty.name}`;
    }

    // 匹配台湾省县市
    const taiwanCity = taiwanProvinceCitiesSC.find(c => c.CityName.startsWith(cityName));
    if (taiwanCity) {
        return `台湾省 ${taiwanCity.CityName}`;
    }

    // 匹配省级行政区
    const mainlandProvince = province.find(p => p.name.startsWith(cityName));
    if (mainlandProvince) {
        return MUNICIPALITY_AND_SAR.includes(mainlandProvince.province)
            ? mainlandProvince.name
            : `${mainlandProvince.name} ${city.find(c => c.province === province.province && c.city === "01").name}`; //自动使用省会
    }
    return `<span style="color:red">${cityName}</span>`;
}

module.exports = { FullCityName };

function main() {
    console.log('地名匹配测试（输入 Ctrl+D 退出）');
    process.stdout.write('请输入地名: ');

    let input = '';
    process.stdin.setEncoding('utf8');

    process.stdin.on('data', (chunk) => {
        input += chunk;
        const lines = input.split('\n');

        // 处理所有完整的行（除了最后一行）
        for (let i = 0; i < lines.length - 1; i++) {
            const cityName = lines[i].trim();
            if (cityName) {
                const result = FullCityName(cityName);
                console.log(`结果: ${result}`);
            }
            process.stdout.write('请输入地名: ');
        }

        // 保留最后一行（可能不完整）
        input = lines[lines.length - 1];
    });

    process.stdin.on('end', () => {
        // 处理最后一行（如果有）
        const cityName = input.trim();
        if (cityName) {
            const result = FullCityName(cityName);
            console.log(`结果: ${result}`);
        }
        console.log('\n程序结束');
        process.exit(0);
    });

    // 确保程序不会自动退出
    process.stdin.resume();
}

if (require.main === module) {
    main();
}