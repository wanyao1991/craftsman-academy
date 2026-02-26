<template>
  <div class="login-container">
    <el-card class="login-card" shadow="hover">
      <div slot="header" class="login-header">
        <h2>系统登录</h2>
      </div>

      <el-tabs v-model="loginType" class="login-tabs" @tab-click="clearError">
        <el-tab-pane label="账号密码登录" name="account"></el-tab-pane>
        <el-tab-pane label="手机号验证码登录" name="phone"></el-tab-pane>
      </el-tabs>

      <el-form
          ref="loginFormRef"
          :model="form"
          :rules="rules"
          class="login-form"
          label-width="0"
      >
        <template v-if="loginType === 'account'">
          <el-form-item prop="account">
            <el-input
                v-model="form.account"
                placeholder="请输入账号"
                :disabled="loading"
                prefix-icon="el-icon-user"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
                v-model="form.password"
                type="password"
                placeholder="请输入密码"
                :disabled="loading"
                prefix-icon="el-icon-lock"
                show-password
            ></el-input>
          </el-form-item>
        </template>
        <template v-else>
          <el-form-item prop="phone">
            <el-input
                v-model="form.phone"
                placeholder="请输入手机号"
                :disabled="loading"
                prefix-icon="el-icon-mobile-phone"
            ></el-input>
          </el-form-item>
          <el-form-item prop="code">
            <el-row :gutter="10">
              <el-col :span="16">
                <el-input
                    v-model="form.code"
                    placeholder="请输入6位验证码"
                    :disabled="loading"
                    prefix-icon="el-icon-sms"
                ></el-input>
              </el-col>
              <el-col :span="8">
                <el-button
                    type="primary"
                    class="get-code-btn"
                    @click="getCode"
                    :disabled="loading || !form.phone || codeCount > 0"
                >
                  {{ codeCount > 0 ? `${codeCount}s后重新获取` : '获取验证码' }}
                </el-button>
              </el-col>
            </el-row>
          </el-form-item>
        </template>

        <el-form-item v-if="errorMsg">
          <el-alert
              :message="errorMsg"
              type="error"
              show-icon
              :closable="false"
              class="error-alert"
          ></el-alert>
        </el-form-item>

        <el-form-item class="login-btn-item">
          <el-button
              type="primary"
              class="login-btn"
              @click="handleLogin"
              :loading="loading"
              icon="el-icon-user-solid"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-actions">
        <el-link type="primary" :to="{ path: '/forget-password' }">忘记密码？</el-link>
        <el-link type="success" :to="{ path: '/register' }">立即注册</el-link>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    const validatePhone = (rule, value, callback) => {
      const phoneReg = /^1[3-9]\d{9}$/
      if (!value) {
        callback(new Error('请输入手机号'))
      } else if (!phoneReg.test(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }

    const validateCode = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入验证码'))
      } else if (value.length !== 6) {
        callback(new Error('请输入6位验证码'))
      } else {
        callback()
      }
    }

    return {
      loginType: 'account',
      form: {
        account: '',
        password: '',
        phone: '',
        code: ''
      },
      rules: {
        account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
        phone: [{ validator: validatePhone, trigger: 'blur' }],
        code: [{ validator: validateCode, trigger: 'blur' }]
      },
      loading: false,
      errorMsg: '',
      codeCount: 0,
      codeTimer: null
    }
  },
  methods: {
    clearError() {
      this.errorMsg = ''
      if (this.loginType === 'account') {
        this.form.phone = ''
        this.form.code = ''
      } else {
        this.form.account = ''
        this.form.password = ''
      }
      this.$refs.loginFormRef.clearValidate()
    },
    async getCode() {
      try {
        await this.$refs.loginFormRef.validateField('phone')
      } catch (err) {
        return
      }
      this.loading = true
      try {
        await new Promise(resolve => setTimeout(resolve, 800))
        this.codeCount = 60
        this.codeTimer = setInterval(() => {
          this.codeCount--
          if (this.codeCount <= 0) {
            clearInterval(this.codeTimer)
            this.codeCount = 0
          }
        }, 1000)
        this.$message.success('验证码已发送，请注意查收')
      } catch (err) {
        this.$message.error('验证码发送失败，请重试')
      } finally {
        this.loading = false
      }
    },
    async handleLogin() {
      let validateFields = this.loginType === 'account'
          ? ['account', 'password']
          : ['phone', 'code']
      try {
        await this.$refs.loginFormRef.validateField(validateFields)
      } catch (err) {
        return
      }
      this.loading = true
      this.errorMsg = ''
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        localStorage.setItem('token', 'user_token_' + new Date().getTime())
        const redirect = this.$route.query.redirect || '/'
        this.$router.push(redirect)
        this.$message.success('登录成功')
      } catch (err) {
        this.errorMsg = err.message || '登录失败，请检查账号信息'
        this.$message.error(this.errorMsg)
      } finally {
        this.loading = false
      }
    }
  },
  beforeDestroy() {
    if (this.codeTimer) {
      clearInterval(this.codeTimer)
    }
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 !important; /* 强制清除margin */
  padding: 0 !important; /* 强制清除padding */
  overflow: hidden; /* 防止滚动条 */
}

.login-card {
  width: 450px;
  padding: 20px 0;
  margin: 0 !important; /* 关键：清除card默认外间距 */

}

.login-header {
  text-align: center;
  padding: 0;
  margin-bottom: 20px;
}

.login-header h2 {
  margin: 0;
  color: #1f2d3d;
  font-size: 22px;
}

.login-tabs {
  margin-bottom: 20px;
}

.login-form {
  padding: 0 40px;
  margin-bottom: 10px;
}

/* 确保输入框宽度100% */
.login-form >>> .el-input__inner {
  width: 100%;
  box-sizing: border-box;
}

.get-code-btn {
  width: 100%;
}

.error-alert {
  margin: 0;
  padding: 8px 15px;
  font-size: 12px;
}

.login-btn-item {
  margin-bottom: 0;
}

/* 登录按钮宽度100%，与输入框对齐 */
.login-btn {
  width: 100%;
  height: 40px;
  font-size: 16px;
}

.login-actions {
  display: flex;
  justify-content: space-between;
  padding: 0 40px;
  margin-top: 10px;
}
</style>