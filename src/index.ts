import axios from 'axios';
import moment from 'moment';

// 用户接口定义
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

// 调试工具类
class ThirdPartyDebugger {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/users/1';

  /**
   * 调试 axios HTTP 请求
   * 在这里设置断点，然后按 F11 进入 axios 内部
   */
  async debugAxios(): Promise<User> {
    console.log('🚀 开始调试 axios...');
    
    try {
      // 设置断点在这里，然后按 F11 进入 axios 内部
      const response = await axios.get<User>(this.apiUrl, {
        timeout: 10000,
        headers: {
          'User-Agent': 'DebugDemo/1.0',
          'Accept': 'application/json'
        }
      });

      console.log('✅ Axios 请求成功');
      return response.data;

    } catch (error) {
      console.error('❌ Axios 请求失败:', error);
      throw error;
    }
  }

  /**
   * 调试 moment 日期处理
   * 在这里设置断点，然后按 F11 进入 moment 内部
   */
  debugMoment(): { current: string; formatted: string; future: string } {
    console.log('📅 开始调试 moment...');
    
    try {
      // 设置断点在这里，然后按 F11 进入 moment 内部
      const now = moment();
      const formatted = now.format('YYYY-MM-DD HH:mm:ss');
      const futureDate = now.add(7, 'days').format('YYYY-MM-DD');

      console.log('✅ Moment 操作成功');
      
      return {
        current: now.toISOString(),
        formatted,
        future: futureDate
      };

    } catch (error) {
      console.error('❌ Moment 操作失败:', error);
      throw error;
    }
  }

  /**
   * 复杂场景：组合多个第三方库调用
   */
  async debugComplexScenario(): Promise<{
    user: User;
    timestamp: string;
    nextWeek: string;
  }> {
    console.log('🔗 开始复杂场景调试...');
    
    try {
      // 调试 axios
      const user = await this.debugAxios();
      
      // 调试 moment
      const dateInfo = this.debugMoment();
      
      // 使用 moment 进行更多操作
      const nextWeek = moment().add(1, 'week').format('dddd, MMMM Do YYYY');
      
      console.log('✅ 复杂场景调试成功');
      
      return {
        user,
        timestamp: dateInfo.formatted,
        nextWeek
      };

    } catch (error) {
      console.error('❌ 复杂场景调试失败:', error);
      throw error;
    }
  }
}

// 工具函数：格式化输出
function formatDebugOutput(title: string, data: any): void {
  console.log(`\n📊 ${title}`);
  console.log('─'.repeat(50));
  if (typeof data === 'object') {
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log(data);
  }
  console.log('─'.repeat(50));
}

// 主调试函数
async function runDebugSession(): Promise<void> {
  console.log('🎯 ===== TypeScript 第三方库调试演示 =====\n');
  
  const debuggerInstance = new ThirdPartyDebugger();
  
  try {
    // 阶段1: 单独调试 axios
    console.log('1. 🔍 调试 Axios HTTP 请求');
    const userData = await debuggerInstance.debugAxios();
    formatDebugOutput('用户信息', {
      name: userData.name,
      email: userData.email,
      phone: userData.phone
    });

    // 阶段2: 单独调试 moment
    console.log('\n2. 🔍 调试 Moment 日期处理');
    const dateInfo = debuggerInstance.debugMoment();
    formatDebugOutput('日期信息', dateInfo);

    // 阶段3: 综合调试
    console.log('\n3. 🔍 综合业务逻辑调试');
    const complexResult = await debuggerInstance.debugComplexScenario();
    formatDebugOutput('综合结果', {
      user: complexResult.user.name,
      timestamp: complexResult.timestamp,
      nextWeek: complexResult.nextWeek
    });

    console.log('\n🎉 所有调试任务完成！');
    
  } catch (error) {
    console.error('\n💥 调试过程中出错:');
    if (error instanceof Error) {
      console.error(`   错误信息: ${error.message}`);
      if (error.stack) {
        console.error(`   堆栈跟踪: ${error.stack.split('\n').slice(0, 3).join('\n')}`);
      }
    } else {
      console.error('   未知错误:', error);
    }
  }
  
  console.log('\n🎯 ===== 调试会话结束 =====');
}

// 错误处理
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ 未处理的 Promise 拒绝:');
  console.error(reason);
  process.exit(1);
});

// 启动应用
async function main(): Promise<void> {
  try {
    await runDebugSession();
  } catch (error) {
    console.error('❌ 应用程序崩溃:');
    console.error(error);
    process.exit(1);
  }
}

// 运行主函数
if (require.main === module) {
  main();
}

// 导出用于测试
export { ThirdPartyDebugger, runDebugSession };