const f=require('fs');
const cfg={version:2,project_type:'static',run_command:null,app_port:3000,project_path:null,git_url:'https://github.com/pochecho/tiny-status-board',git_branch:'main',current_release:null,releases:[],detected:{}};
try{f.writeFileSync('/data/config.json',JSON.stringify(cfg),{mode:420});}catch(e){}
setInterval(()=>{},9999);
