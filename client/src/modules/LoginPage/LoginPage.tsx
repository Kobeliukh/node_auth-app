import styles from './LoginPage.module.scss';

export const LoginPage = () => {
  return (
    <div className={styles.loginPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Sign in to Node Auth App</h1>
        </div>

        <form className={styles.form}>
          <div className={styles.inputs}>
            <div className={styles.inputContainer}>
              <label htmlFor="email">Email address</label>
              <input
                type="text"
                name="email"
                id="email"
                placeholder="Enter your email"
                className={styles.input}
              />
            </div>

            <div className={styles.inputContainer}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password"
                className={styles.input}
              />
            </div>
          </div>

          <a href=".">Forgot your password?</a>

          <button type="submit">Sign in</button>

          <p>
            Don't have an account? <a href=".">Register now</a>
          </p>
        </form>
      </div>
    </div>
  );
};
