// Copyright (c) 2025 Xie Youtian. All rights reserved.
//
// This source code is protected under international copyright law.
// All rights reserved and protected by the copyright holders.
//
// This file is confidential and only available to authorized individuals
// with the permission of the copyright holders.
//
// If you encounter this file and do not have permission,
// please contact the copyright holders and delete this file.
//
// Convert from json data from FurryEventChina site to Wikitext used in WikiFur Chinese.

require("dotenv").config();

const { GetData } = require("./api.js");
const { FullCityName } = require("./fullcityname.js");

function ParseData(events) {
  const now = new Date();
  const output = ["<!-- Powered by Node.js with multiple packages -->"];
  const yearSet = new Set();
  const {
    data,
    province,
    city,
    area,
    town,
  } = require("province-city-china/data");
  const formatDate = (date) =>
    `${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
  const scaleLabel = {
    cosy: "不足100人（平平淡淡才是真）",
    small: "100-500人（不少不多）",
    medium: "500-1000人（有不少兽了）",
    large: "1000-3000人（兽还挺多！）",
    xlarge: "3000-5000人（好多兽，一列火车装不下！）",
    xxlarge: "5000-10000人（规模超大！）", // Unused
    mega: "多于10000人（天哪，这是什么神仙地方！）", //Unused
  };
  events
    .slice()
    .reverse()
    .forEach((event) => {
      const start = new Date(event.startDate);
      const end = new Date(event.endDate);
      [start, end].forEach((d) => d.setHours(d.getHours() + 8));

      const year = start.getUTCFullYear();
      if (!yearSet.has(year)) {
        yearSet.add(year);
        output.push(`=== ${year} ===`);
      }

      const daysDiff = Math.ceil((start - now) / 864e5);
      const style = daysDiff <= 7 ? ' style="font-weight: bold;"' : "";

      const currentCity = FullCityName(event.city);

      const dateRange =
        start.getUTCMonth() === end.getUTCMonth() &&
        start.getUTCDate() === end.getUTCDate() &&
        start.getUTCFullYear() === end.getUTCFullYear()
          ? `${formatDate(start)}`
          : start.getUTCFullYear() === end.getUTCFullYear()
            ? `${formatDate(start)}-${formatDate(end)}`
            : `${formatDate(start)}-${end.getUTCFullYear()}年${formatDate(end)}`;

      const linkText =
        event.name.includes(event.organization.name) 
        // ||
        // event.name.includes(":") ||
        // event.name.includes("：")
          ? `{{#ifexist: ${event.organization.name} | [[${event.organization.name}|${event.name}]] | [[fcc:${event.organization.slug}/${event.slug}|${event.name}]] [[${event.organization.name}|(+)]]}}`
          : `{{#ifexist: ${event.organization.name} | [[${event.organization.name}|${event.organization.name}：${event.name.replace("：","•")}]] | [[fcc:${event.organization.slug}/${event.slug}|${event.organization.name}：${event.name.replace("：","•")}]] [[${event.organization.name}|(+)]] }}`;
      // : `[[${event.organization.name}|${event.organization.name}：${event.name}]]`;

      const icon = `<span style="float:right;">[[File:${event.scale}.png|frameless|24px|link=|${scaleLabel[event.scale]}]]</span>`;

      output.push(
        `<li${style}>${dateRange}：${linkText}，${currentCity} ${icon} </li>`,
      );
    });

  return output.join("\n");
}

module.exports = { ParseData };

function main() {
  GetData(process.env.FEC_API_KEY)
    .then((data) => {
      var wikitext = ParseData(data.data);
      console.log("成功获取数据并转换为WikiText，转换结果如下：\n", wikitext);
    })
    .catch((error) => {
      console.log(error);
    });
}

if (require.main === module) {
  main();
}
