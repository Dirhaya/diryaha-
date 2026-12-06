/* Local, conservative amount extraction. No network, storage, or message permissions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GharsSMS=api})(globalThis,function(){
'use strict';
function parse(raw){
 if(typeof raw!=='string'||!raw.trim()||raw.length>3000)throw Error('Paste one purchase SMS, up to 3,000 characters.');
 const text=raw.replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/٫/g,'.').replace(/٬/g,',');
 if(/\b(?:otp|pin|password|passcode|verification|verify|one[ -]?time|security code|authentication|activation)\b|رمز|كلمة المرور/i.test(text))throw Error('Do not paste OTPs, PINs or security messages. Use a completed purchase alert only.');
 if(/\b(?:refund|reversal|reversed|declined|failed|pending|transfer|withdrawal|credited|salary|received|cashback|payment due|minimum payment|statement|scheduled|request|attempt)\b/i.test(text))throw Error('This may be a transfer, refund, cash movement or uncompleted payment. Record it manually using the correct entry type.');
 if(/\b(?:USD|EUR|GBP|SAR|INR|OMR|KWD|BHD|QAR|JPY|CNY|AUD|CAD|CHF)\b|[$€£]/i.test(text))throw Error('Foreign-currency alerts need manual review. Enter the actual AED amount charged by your bank.');
 if(!/\b(?:purchase|purchased|spent|debited|paid|payment of|payment for)\b/i.test(text))throw Error('No supported purchase wording found. Enter the expense manually.');
 // Balance amounts are not the purchase amount. Never infer a bank balance.
 const withoutBalance=text.replace(/(?:available\s+(?:balance|limit)|avl\.?\s*(?:bal(?:ance)?\.?|limit)|remaining\s+(?:balance|limit)|balance|bal\.)\s*[:=]?\s*(?:AED\s*[\d,.]+|[\d,.]+\s*AED)/gi,'');
 const pattern=/\bAED\s*([0-9][0-9,]*(?:\.[0-9]+)?)\b|\b([0-9][0-9,]*(?:\.[0-9]+)?)\s*AED\b/gi;
 const matches=[...withoutBalance.matchAll(pattern)];
 if(matches.length!==1)throw Error('The purchase amount is ambiguous. Enter the expense manually instead.');
 const value=matches[0][1]||matches[0][2];
 if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value))throw Error('Check the purchase amount and enter it manually.');
 const [whole,part='']=value.replace(/,/g,'').split('.'),amount=Number(whole)*100+Number(part.padEnd(2,'0'));
 if(!Number.isSafeInteger(amount)||amount<=0||amount>999999999999)throw Error('Check the purchase amount and enter it manually.');
 return {amount}; // No raw SMS, merchant, card digits, balance, or date is retained.
}
return {parse};
});
