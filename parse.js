// Copyright (c) 2025 Xie Youtian. All Rights Reserved.
// 
// This source code is protected under international copyright law.  All rights
// reserved and protected by the copyright holders.
// This file is confidential and only available to authorized individuals with the
// permission of the copyright holders.  If you encounter this file and do not have
// permission, please contact the copyright holders and delete this file.
//
// Convert from json data from FurryEventChina site to Wikitext used in WikiFur Chinese.

require('dotenv').config();

const taiwanProvinceCitiesSC = require('./twprovince.json');
const { data, province, city, area, town } = require('province-city-china/data');
// const province = province;
// const city = city;

const { GetData } = require('./api.js'); 

function ParseData(events) {
    const now = new Date();
    const output = ['<!-- Powered by Node.js with multiple packages -->'];
    const yearSet = new Set();
    const { data, province, city, area, town } = require('province-city-china/data');
    const formatDate = date => `${date.getMonth() + 1}月${date.getDate()}日`;
    const scaleLabel = {
        "cosy": "不足100人（平平淡淡才是真）",
        "small": "100-500人（不少不多）",
        "medium": "500-1000人（有不少兽了）",
        "large": "1000-3000人（兽还挺多！）",
        "xlarge": "3000-5000人（好多兽，一列火车装不下！）",
        "xxlarge": "5000-10000人（规模超大！）", // Unused
        "mega": "多于10000人（天哪，这是什么神仙地方！）" //Unused
    }
    events.slice().reverse().forEach(event => {
        const start = new Date(event.startDate);
        const end = new Date(event.endDate);
        [start, end].forEach(d => d.setHours(d.getHours() + 8));

        const year = start.getFullYear();
        if (!yearSet.has(year)) {
            yearSet.add(year);
            output.push(`=== ${year} ===`);
        }

        const daysDiff = Math.ceil((start - now) / 864e5);
        const style = daysDiff <= 7 ? ' style="font-weight: bold;"' : '';

        // const city = (function (cityName) {
        //     var result = province.find(province => province.name.startsWith(cityName)); // 匹配特别行政区、直辖市或省份
        //     if (typeof result != "undefined"){
        //         if (["11","12","31","50","81","82"].includes(result.province))return result.name; // 如果是直辖市、港澳特别行政区，直接返回全称
        //         else return result.name + " " + city.find(city => result.province === city.province && city.city === "01").name; // 否则返回省会或自治区首府
        //     }
        //     else result = city.find(city => city.name.startsWith(cityName)); //  匹配其它城市
        //     if (typeof result != "undefined") return province.find(province => result.province === province.province).name + " " + result.name;
        //     else result = taiwanProvinceCitiesSC.find(city => city.CityName.startsWith(cityName)); //  匹配台湾省
        //     if (typeof result != "undefined") return "台湾省 " + result.CityName;
        //     else return '<span style="color:red">' + cityName + "</span>";
        // })(event.city);

        const currentCity = (function (cityName) {
            // 直辖市或特别行政区，Magic number, 神奇吧！
            const DIRECTLY_GOVERNED = ["11","12","31","50","81","82"];

            // 优先匹配地级市，希望这个字段里面，“吉林”指吉林市而非吉林省😂
            const mainlandCity = city.find(c => c.name.startsWith(cityName));
            if (mainlandCity) {
                const mainlandCityProvince = province.find(p => p.province.startsWith(mainlandCity.province));
                return `${mainlandCityProvince.name} ${mainlandCity.name}`;
            }

            // 匹配台湾省
            const taiwanCity = taiwanProvinceCitiesSC.find(c => c.CityName.startsWith(cityName));
            if (taiwanCity) {
                return `台湾省 ${taiwanCity.CityName}`;
            }

            // 匹配省级行政区
            const mainlandProvince = province.find(p => p.name.startsWith(cityName));
            if (mainlandProvince) {
                return DIRECTLY_GOVERNED.includes(mainlandProvince.province)
                    ? mainlandProvince.name
                    : `${mainlandProvince.name} ${city.find(c => c.province === province.province && c.city === "01").name}`; //自动使用省会
            }




            return `<span style="color:red">${cityName}</span>`;
        })(event.city);

        const dateRange = start.getFullYear() === end.getFullYear()
            ? `${formatDate(start)}-${formatDate(end)}`
            : `${formatDate(start)}-${end.getFullYear()}年${formatDate(end)}`;


        const linkText =
                event.name.includes(event.organization.name) || event.name.includes(":") || event.name.includes("：")
            ? `{{#ifexist: ${event.organization.name} | [[${event.organization.name}|${event.name}]] | [${event.cnUrl} ${event.name}] [[${event.organization.name}|(+)]]}}`
            : `{{#ifexist: ${event.organization.name} | [[${event.organization.name}|${event.organization.name}：${event.name}]] | [${event.cnUrl} ${event.organization.name}：${event.name}] [[${event.organization.name}|(+)]] }}`
            // : `[[${event.organization.name}|${event.organization.name}：${event.name}]]`;

        const icon = `<span style="float:right;">[[File:${event.scale}.png|frameless|36px|link=|${scaleLabel[event.scale]}]]</span>`;

        output.push(`<li${style}>${dateRange}：${linkText}，${currentCity} ${icon} </li>`);
    });

    return output.join('\n');
}

module.exports = { ParseData };


function main(){
    GetData(process.env.FEC_API_KEY)
        .then(data => {
            var wikitext = ParseData(data.data);
            console.log("成功获取数据并转换为WikiText，转换结果如下：\n", wikitext)
        })
        .catch(error => {
            console.log(error);
        });
}

if (require.main===module){
    main();
}