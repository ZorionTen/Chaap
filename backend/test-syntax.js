// Simple syntax test
console.log('Testing imports...');

try {
  // Test if files can be imported without syntax errors
  const path = require('path');
  
  // Test main files
  require('./src/app.module.js');
  console.log('✅ app.module.js - OK');
  
  require('./src/main.js');
  console.log('✅ main.js - OK');
  
  require('./src/config/configuration.js');
  console.log('✅ configuration.js - OK');
  
  require('./src/config/env.validation.js');
  console.log('✅ env.validation.js - OK');
  
  require('./src/modules/users/schemas/user.schema.js');
  console.log('✅ user.schema.js - OK');
  
  require('./src/modules/users/users.service.js');
  console.log('✅ users.service.js - OK');
  
  require('./src/modules/users/users.controller.js');
  console.log('✅ users.controller.js - OK');
  
  require('./src/modules/users/users.module.js');
  console.log('✅ users.module.js - OK');
  
  require('./src/modules/auth/auth.service.js');
  console.log('✅ auth.service.js - OK');
  
  require('./src/modules/auth/auth.controller.js');
  console.log('✅ auth.controller.js - OK');
  
  require('./src/modules/auth/auth.module.js');
  console.log('✅ auth.module.js - OK');
  
  console.log('\n🎉 All files have valid JavaScript syntax!');
  
} catch (error) {
  console.error('❌ Syntax error found:', error.message);
  console.error('File:', error.stack.split('\n')[1]);
}
