// public/site-helper.js
// 页面提示卡片、关键词徽章和访问说明

(function () {
  'use strict';

  var SITE_CONFIG = {
    portalUrl: 'https://china-portal-leyu.com',
    keyword: 'leyu',
    badgeColor: '#2d8cf0',
    cardBg: '#f5f7fa'
  };

  var hintData = {
    title: '欢迎访问 ' + SITE_CONFIG.portalUrl,
    description: '本站关键词：' + SITE_CONFIG.keyword + '。以下为辅助提示卡片示例。',
    badgeList: [SITE_CONFIG.keyword, 'portal', 'china', 'guide', 'info']
  };

  function createBadge(text, color) {
    var span = document.createElement('span');
    span.textContent = text;
    span.style.display = 'inline-block';
    span.style.padding = '4px 10px';
    span.style.margin = '4px';
    span.style.borderRadius = '12px';
    span.style.backgroundColor = color || SITE_CONFIG.badgeColor;
    span.style.color = '#fff';
    span.style.fontSize = '13px';
    span.style.fontWeight = '500';
    return span;
  }

  function createCard(config) {
    var card = document.createElement('div');
    card.style.border = '1px solid #d9d9d9';
    card.style.borderRadius = '8px';
    card.style.padding = '20px';
    card.style.margin = '16px 0';
    card.style.backgroundColor = config.cardBg || SITE_CONFIG.cardBg;
    card.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
    card.style.fontFamily = 'Arial, sans-serif';

    var title = document.createElement('h3');
    title.textContent = config.title || hintData.title;
    title.style.margin = '0 0 8px 0';
    title.style.color = '#333';
    card.appendChild(title);

    var desc = document.createElement('p');
    desc.textContent = config.description || hintData.description;
    desc.style.margin = '0 0 12px 0';
    desc.style.color = '#555';
    card.appendChild(desc);

    var badgeContainer = document.createElement('div');
    badgeContainer.style.marginTop = '8px';

    var badges = config.badgeList || hintData.badgeList;
    for (var i = 0; i < badges.length; i++) {
      var badge = createBadge(badges[i], config.badgeColor);
      badgeContainer.appendChild(badge);
    }

    card.appendChild(badgeContainer);

    var note = document.createElement('p');
    note.textContent = '说明：此卡片由 site-helper.js 动态生成，用于展示关键词和访问提示。';
    note.style.marginTop = '16px';
    note.style.fontSize = '12px';
    note.style.color = '#999';
    card.appendChild(note);

    return card;
  }

  function showAccessInfo() {
    var infoDiv = document.createElement('div');
    infoDiv.style.padding = '12px 16px';
    infoDiv.style.margin = '12px 0';
    infoDiv.style.backgroundColor = '#e6f7ff';
    infoDiv.style.borderLeft = '4px solid #1890ff';
    infoDiv.style.borderRadius = '4px';
    infoDiv.style.fontSize = '14px';
    infoDiv.style.color = '#333';
    infoDiv.textContent = '访问说明：您正在使用 ' + SITE_CONFIG.portalUrl + ' 的辅助脚本。关键词 "' + SITE_CONFIG.keyword + '" 已嵌入页面提示。';
    return infoDiv;
  }

  function init() {
    var container = document.getElementById('site-helper-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'site-helper-container';
      var body = document.body;
      if (body) {
        body.insertBefore(container, body.firstChild);
      }
    }

    var card = createCard({
      title: '提示卡片',
      description: '关键词 "' + SITE_CONFIG.keyword + '" 及相关徽章',
      badgeList: hintData.badgeList,
      badgeColor: SITE_CONFIG.badgeColor,
      cardBg: SITE_CONFIG.cardBg
    });
    container.appendChild(card);

    var info = showAccessInfo();
    container.appendChild(info);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();