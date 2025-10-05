<script setup lang="ts"></script>
<template>
  <section class="auth">
    <input id="auth-toggle"
           type="checkbox"
           class="auth__toggle"
           tabindex="-1"
           aria-label="Переключение формы: вход/регистрация" />

    <div class="auth__card">
      <header class="auth__header">
        <div class="auth__brand">
          <Icon name="heroicons:sparkles" class="auth__brand-icon"/>
          <span class="auth__brand-title">Welcome</span>
        </div>
        <button type="button" class="auth__logout">Выйти</button>
      </header>

      <div class="auth__switch">
        <label for="auth-toggle" class="auth__switch-btn auth__switch-btn--login">Войти</label>
        <label for="auth-toggle" class="auth__switch-btn auth__switch-btn--register">Зарегистрироваться</label>
        <div class="auth__switch-indicator" aria-hidden="true"></div>
      </div>

      <form class="auth__form auth__form--login" autocomplete="off" novalidate>
        <div class="auth__field">
          <label class="auth__label" for="login-email">Почта</label>
          <input class="auth__input"
                 id="login-email"
                 name="email"
                 type="email"
                 autocomplete="email"
                 inputmode="email"
                 autocapitalize="off"
                 spellcheck="false"
                 placeholder="you@example.com"/>
        </div>

        <div class="auth__field">
          <label class="auth__label" for="login-password">Пароль</label>
          <input class="auth__input"
                 id="login-password"
                 name="password"
                 type="password"
                 autocomplete="current-password"
                 placeholder="••••••••"/>
        </div>

        <button class="auth__submit" type="submit">Войти</button>
      </form>

      <form class="auth__form auth__form--register" autocomplete="off" novalidate>
        <div class="auth__field">
          <label class="auth__label" for="reg-email">Почта</label>
          <input class="auth__input"
                 id="reg-email"
                 name="email"
                 type="email"
                 autocomplete="email"
                 inputmode="email"
                 autocapitalize="off"
                 spellcheck="false"
                 placeholder="you@example.com"/>
        </div>

        <div class="auth__field">
          <label class="auth__label" for="reg-password">Пароль</label>
          <input class="auth__input"
                 id="reg-password"
                 name="password"
                 type="password"
                 autocomplete="new-password"
                 placeholder="Минимум 8 символов"/>
        </div>

        <div class="auth__field">
          <label class="auth__label" for="reg-password2">Повторите пароль</label>
          <input class="auth__input"
                 id="reg-password2"
                 name="password_repeat"
                 type="password"
                 autocomplete="new-password"
                 placeholder="Повторите пароль"/>
        </div>

        <button class="auth__submit" type="submit">Создать аккаунт</button>
      </form>

      <footer class="auth__footer">
        <p class="auth__hint">
          Уже есть аккаунт?
          <label class="auth__link" for="auth-toggle">Войти</label>
        </p>
        <p class="auth__hint">
          Нет аккаунта?
          <label class="auth__link" for="auth-toggle">Зарегистрироваться</label>
        </p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
  @import "auth.scss";
</style>