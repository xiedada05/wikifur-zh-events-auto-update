# -*- coding: utf-8 -*-
# Copyright (c) 2025 Xie Youtian. All rights reserved.
#
# This source code is protected under international copyright law.  All rights
# reserved and protected by the copyright holders.
# This file is confidential and only available to authorized individuals with the
# permission of the copyright holders.  If you encounter this file and do not have
# permission, please contact the copyright holders and delete this file.
#
# Convert from json data from furryfusion.net site to Wikitext used in WikiFur Chinese.
# Legacy code, for showcase only. No one would expect this Python
# file to be called properly in a Node.js package.

import datetime
import requests

# import codecs
# import io
# import sys
# sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf8')
# sys.stdout = codecs.getwriter('utf8')(sys.stdout.buffer)


url = "https://api.furryfusion.net/service/activity"
headers = {"User-Agent": "Power Automate/0.1"}

response = requests.get(
    url=url,
    headers=headers,
    timeout=30,
    allow_redirects=True,
    verify=False
)

data = response.json()

# print(data)

# 验证返回数据格式
if 'data' in data and isinstance(data['data'], list):
    event_list = data['data']
else:
    event_list = []

# print(event_list)

yearlist = []  # 活动年份列表
wikitext = ''  # 用于存储转换后的WikiText文本
current_line = ''

# 定义自治区、特别行政区和直辖市的映射字典，以免出现“广西省”等错误
ar_dict = {  # 民族自治区
    "广西": "广西壮族自治区",
    "新疆": "新疆维吾尔族自治区",
    "宁夏": "宁夏回族自治区",
    "内蒙古": "内蒙古自治区",
    "西藏": "西藏自治区",
}
sar_dict = {  # 特别行政区
    "香港": "香港特别行政区",
    "澳门": "澳门特别行政区"
}
dir_city_dict = {  # 直辖市
    '上海': '上海市',
    '北京': '北京市',
    '重庆': '重庆市',
    '天津': '天津市'
}

# 遍历活动列表，生成WikiText格式的活动信息

# 定义常量
MONTH = "月"
DAY = "日"
YEAR = "年"
CITY_SUFFIX = "市"
DISTRICT_SUFFIX = "区"
PROVINCE_SUFFIX = "省"

for entry in event_list:
    # 解析活动开始和结束日期
    try:
        sdate = datetime.datetime.strptime(
            entry['time_start'], '\u0025Y.\u0025m.\u0025d').date()
        edate = datetime.datetime.strptime(
            entry['time_end'], '\u0025Y.\u0025m.\u0025d').date()
    except ValueError as e:
        print(f"日期解析错误: {e}")
        continue

    locstr = ''

    start_year = sdate.year
    if str(start_year) not in yearlist:
        yearlist.append(str(start_year))
        wikitext += f'== {start_year} ==\r\n'

    if sdate == edate:  # 单日活动
        current_line = f"{sdate.month}{MONTH}{sdate.day}{DAY}： "
    elif start_year != edate.year:  # 跨年活动
        current_line = f"{sdate.month}{MONTH}{sdate.day}{DAY}-{edate.year}{YEAR}{edate.month}{MONTH}{edate.day}{DAY}： "
    else:  # 多日活动
        current_line = f"{sdate.month}{MONTH}{sdate.day}{DAY}-{edate.month}{MONTH}{edate.day}{DAY}： "

    if entry['title'] == entry['name']:
        current_line += f"[[{entry['title']}]]"
    else:
        current_line += f"[[{entry['title']}|{entry['title']}：{entry['name']}]]"

    # 解析和格式化活动地点
    loctuple = tuple(entry['address'].split('·'))
    if len(loctuple) != 2:
        print("地点解析错误: 地点字符串格式不正确")
        continue

    nofurtherlabel_flag = False
    for d in [dir_city_dict, ar_dict, sar_dict]:
        try:
            locstr += d[loctuple[0]]
        except KeyError:
            continue
        else:
            if d is dir_city_dict:  # 是直辖市
                locstr += f" {loctuple[1]}{DISTRICT_SUFFIX}"  # 添加市辖区区名
                nofurtherlabel_flag = True
            elif d is sar_dict:  # 是特别行政区
                nofurtherlabel_flag = True  # 忽略loctuple[1]

    if not nofurtherlabel_flag:
        locstr += f"{loctuple[0]}{PROVINCE_SUFFIX} {loctuple[1]}{CITY_SUFFIX}"
    current_line += "，" + locstr
    if entry["state"] == 2:
        current_line += "\t🎫"
    if entry["state"] == 3 or (sdate - datetime.date.today()) <= datetime.timedelta(days=7) or (sdate <= datetime.date.today() <= edate):  # 14天内或在时间范围内或状态码为3
        current_line = "<b>" + current_line + "</b>"  # 加粗
    if entry["state"] == 4:
        current_line = "<s>" + current_line + "</s>"  # 删除线
    wikitext += "<li>" + current_line + "\r\n"

print(wikitext)