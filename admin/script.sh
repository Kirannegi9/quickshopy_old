#!/bin/bash
(crontab -l | grep -v "/usr/bin/php /home/u540694598/domains/quickshopy.in/public_html/admin/artisan dm:disbursement") | crontab -

(crontab -l | grep -v "/usr/bin/php /home/u540694598/domains/quickshopy.in/public_html/admin/artisan store:disbursement") | crontab -

