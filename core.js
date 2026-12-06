export function cueAt(cues,time){let lo=0,hi=cues.length;while(lo<hi){let m=(lo+hi)>>1;if(cues[m].start<=time)lo=m+1;else hi=m}return lo-1}
export function validateManifest(m){if(m?.schema!==1||typeof m.id!=='string'||!Array.isArray(m.cues)||!m.cues.length)throw Error('字幕文件格式不正确');let last=0;for(const c of m.cues){if(typeof c.english!=='string'||typeof c.chinese!=='string'||![c.start,c.chineseStart,c.end].every(Number.isFinite)||c.start<last-.01||c.chineseStart<c.start||c.end<c.chineseStart)throw Error('字幕时间轴不正确');last=c.end}return m}
export function safeRelative(path){if(typeof path!=='string'||path.startsWith('/')||path.includes('\\')||path.split('/').some(x=>x==='..')||/^[a-z]+:/i.test(path))throw Error('无效文件路径');return path}
export function dbxArg(value){return JSON.stringify(value).replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))}
export function phaseAt(cue,time){return time<cue.chineseStart?'en':'zh'}

export function validateAccount(expected,actual){if(!expected||actual!==expected)throw Error('这个播放器仅限预先绑定的 Dropbox 账号。');return true}
