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
// Wikibot main program.

const bot = require("nodemw");
require("dotenv").config();
const { ParseData } = require("./parse.js");
const { GetData } = require("./api.js");

// pass configuration object
var client = new bot({
  protocol: "https",
  server: process.env.WIKIFUR_DOMAIN,
  path: process.env.WIKIFUR_ENDPOINT_PATH,
  debug: false,
  dryRun: process.argv.includes("dry") ? true : false,
});

client.logIn(
  process.env.WIKIFUR_USERNAME,
  process.env.WIKIFUR_PASSWORD,
  (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
  },
);

// client.getArticle("Template:Events", function (err, data) {
//     // error handling
//     if (err) {
//         console.error(err);
//         return;
//     }
//     console.log(data)
// });

GetData(process.env.FEC_API_KEY)
  .then((result) => {
    const content = ParseData(result.data);
    client.edit(
      "Template:Events",
      content,
      "Automatically synced from furrycons.cn",
      true,
      (err, data) => {
        if (err) {
          console.log(data);
          console.error(err);
          return;
        }
        // Optionally handle success
      },
    );
  })
  .catch((err) => {
    console.error(err);
  });
