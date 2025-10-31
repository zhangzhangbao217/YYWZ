// eslint.config.js
import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
// 引入 Prettier 相关配置（新增）
import prettierPlugin from 'eslint-plugin-prettier'

export default defineConfigWithVueTs([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
    // 在这里添加自定义规则（核心步骤）
    rules: {
      // Prettier 格式化规则
      'prettier/prettier': [
        'warn',
        {
          singleQuote: true, // 单引号
          semi: false, // 无分号
          printWidth: 80, // 行宽 80
          trailingComma: 'none', // 无尾逗号
          endOfLine: 'auto', // 自动换行符
        },
      ],
      // Vue 组件命名规则
      'vue/multi-word-component-names': [
        'warn',
        {
          ignores: ['index'], // 忽略 index 组件
        },
      ],
      // 允许 props 解构
      'vue/no-setup-props-destructure': ['off'],
      // 未定义变量报错
      'no-undef': 'error',
    },
  },
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  // 保留 skipFormatting 以避免 ESLint 与 Prettier 冲突（重要）
  skipFormatting,
  // 新增：启用 Prettier 插件
  {
    plugins: {
      prettier: prettierPlugin,
    },
  },
])
