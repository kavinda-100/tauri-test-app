<div align="center">

# 🚀 Tauri + React + TypeScript

### A Modern Desktop Application Template

Build lightning-fast, secure desktop applications with Rust and React

[![Tauri](https://img.shields.io/badge/Tauri-FFC131?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)

</div>

---

## 📋 Table of Contents

- [🎯 About](#-about)
- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [🏗️ Project Structure](#️-project-structure)
- [🔧 Development](#-development)
- [🎣 Custom Hooks Guide](#-custom-hooks-guide)
- [📦 Building & Distribution](#-building--distribution)
- [⚠️ Known Issues](#️-known-issues)
- [📚 Resources](#-resources)

---

## 🎯 About

This template provides a complete foundation for building cross-platform desktop applications using Tauri, React, and TypeScript. It includes custom hooks inspired by TanStack Query patterns for seamless Rust-React communication.

### Why This Template?

- **🎨 Modern Stack** - React 18, TypeScript, Vite for the frontend
- **⚡ Blazing Fast** - Rust backend with async support
- **🔒 Secure** - Tauri's security-first architecture
- **📱 Cross-Platform** - Build for Linux, Windows, and macOS
- **🎣 Smart Hooks** - TanStack Query-inspired patterns for state management
- **📦 Ready to Ship** - Includes build configurations for all platforms

---

## ✨ Features

- ✅ **Custom React Hooks** - `useTauriQuery` and `useTauriMutation` for seamless frontend-backend communication
- ✅ **TypeScript Support** - Full type safety across the stack
- ✅ **Automatic State Management** - Loading, error, and data states handled automatically
- ✅ **Async Operations** - Proper async/await support in Rust commands
- ✅ **Makefile Commands** - Convenient development commands
- ✅ **Multi-Platform Builds** - `.deb`, `.rpm`, `.AppImage`, `.msi`, `.dmg` support

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18+) or **Bun**
- **Rust** (latest stable)
- **System Dependencies** (for Tauri)

### Installation

1. **Clone the repository:**

    ```bash
    git clone <your-repo-url>
    cd tauri-test-app
    ```

2. **Install dependencies:**

    ```bash
    bun install
    # or
    npm install
    ```

3. **Run the development server:**

    ```bash
    make dev
    # or
    bun run tauri dev
    ```

4. **Build for production:**
    ```bash
    make build
    # or
    bun run tauri build
    ```

---

## 🏗️ Project Structure

```
tauri-test-app/
├── src/                      # React frontend
│   ├── App.tsx              # Main React component
│   ├── hooks/               # Custom Tauri hooks
│   │   ├── useTauriQuery.ts
│   │   └── useTauriMutation.ts
│   └── assets/
├── src-tauri/               # Rust backend
│   ├── src/
│   │   ├── lib.rs          # Tauri commands
│   │   └── main.rs
│   ├── Cargo.toml          # Rust dependencies
│   └── tauri.conf.json     # Tauri configuration
├── makefile                 # Development commands
└── package.json
```

---

## 🔧 Development

### Available Commands

| Command        | Description                  |
| -------------- | ---------------------------- |
| `make dev`     | Start development server     |
| `make build`   | Build production application |
| `make clean`   | Remove build artifacts       |
| `make install` | Install dependencies         |

### Manual Commands

```bash
# Development
bun run tauri dev          # Start dev server
bun run tauri build        # Build for production

# Clean builds
rm -rf src-tauri/target    # Remove Rust artifacts
rm -rf node_modules        # Remove Node modules
```

---

---

## 🎣 Custom Hooks Guide

This template includes two powerful React hooks that simplify communication between your React frontend and Rust backend, inspired by TanStack Query patterns.

<div align="center">

| Hook                  | Purpose          | Use Case                                 |
| --------------------- | ---------------- | ---------------------------------------- |
| 🔍 `useTauriQuery`    | Read Operations  | Fetching, querying, with refetch support |
| ✏️ `useTauriMutation` | Write Operations | Creating, updating, deleting data        |

</div>

### 🔍 useTauriQuery Hook

**Perfect for read operations with automatic caching and refetch capabilities.**

#### 🎯 Features

| Feature                      | Description                                           |
| ---------------------------- | ----------------------------------------------------- |
| 🔄 **Auto State Management** | Handles loading, error, and data states automatically |
| 🔁 **Refetch Support**       | Re-run queries with `refetch()`                       |
| 🧹 **Reset Function**        | Clear all states with `reset()`                       |
| 🔄 **Refetch Tracking**      | `isRefetching` flag for UI feedback                   |
| 🎯 **Type Safety**           | Full TypeScript generic support                       |

#### 💡 Usage Example

```typescript
import { useTauriQuery } from './hooks/useTauriQuery';

function UserProfile() {
  const {
    data,           // Response data
    error,          // Error message
    isError,        // Boolean error flag
    loading,        // Initial loading state
    isRefetching,   // Refetch loading state
    queryAsync,     // Function to execute query
    refetch,        // Function to refetch
    reset           // Function to clear states
  } = useTauriQuery<UserData, string>();

  const fetchUser = async () => {
    await queryAsync('get_user_profile', { userId: 123 });
  };

  return (
    <div>
      {loading && <Spinner />}
      {isRefetching && <Badge>Refreshing...</Badge>}
      {isError && <Alert type="error">{error}</Alert>}
      {data && <UserCard user={data} />}

      <Button onClick={fetchUser}>Load Profile</Button>
      <Button onClick={refetch}>Refresh</Button>
      <Button onClick={reset}>Clear</Button>
    </div>
  );
}
```

#### 🎨 When to Use

- ✅ Fetching user data
- ✅ Loading configuration
- ✅ Checking system status
- ✅ Reading file contents
- ✅ Any operation that retrieves data

---

### ✏️ useTauriMutation Hook

**Designed for write operations that modify data.**

#### 🎯 Features

| Feature                      | Description                             |
| ---------------------------- | --------------------------------------- |
| 🔄 **Auto State Management** | Handles loading, error, and data states |
| 🧹 **Reset Function**        | Clear form states after submission      |
| 🎯 **Type Safety**           | Full TypeScript generic support         |
| ⚠️ **Error Tracking**        | `isError` flag for error handling       |

#### 💡 Usage Example

```typescript
import { useTauriMutation } from './hooks/useTauriMutation';

function CreateUser() {
  const [name, setName] = useState('');
  const {
    data,           // Response data
    error,          // Error message
    isError,        // Boolean error flag
    loading,        // Loading state during mutation
    mutationAsync,  // Function to execute mutation
    reset           // Function to clear states
  } = useTauriMutation<User, string>();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await mutationAsync('create_user', { name });
    if (!error) {
      reset();
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <Button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create User'}
      </Button>

      {isError && <Alert type="error">{error}</Alert>}
      {data && <Alert type="success">User created!</Alert>}
    </form>
  );
}
```

#### 🎨 When to Use

- ✅ Creating new records
- ✅ Updating existing data
- ✅ Deleting resources
- ✅ Form submissions
- ✅ Any operation that modifies data

---

### 🦀 Creating Rust Commands

#### Basic Synchronous Command

```rust
#[tauri::command]
fn greet(name: &str) -> Result<String, String> {
    if name.is_empty() {
        Err("Name cannot be empty".to_string())
    } else {
        Ok(format!("Hello, {}! Welcome!", name))
    }
}
```

#### Async Command (Recommended)

```rust
#[tauri::command]
async fn fetch_user_data(user_id: i32) -> Result<UserData, String> {
    // Use tokio for async operations
    tokio::time::sleep(tokio::time::Duration::from_secs(1)).await;

    // Perform async operations (database, HTTP, file I/O)
    match get_user_from_db(user_id).await {
        Ok(user) => Ok(user),
        Err(e) => Err(format!("Failed to fetch user: {}", e))
    }
}
```

> **⚠️ Important:** Always use `async` with `tokio::time::sleep` for delays. Using `std::thread::sleep` will **block the UI** and prevent loading states from working!

#### ⚙️ Registering Commands

Add your commands to the `invoke_handler` in `src-tauri/src/lib.rs`:

```rust
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            fetch_user_data,
            create_user,
            // Add more commands here
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

---

### 📖 Best Practices

#### 1️⃣ Choose the Right Hook

<table>
<tr>
<th>Scenario</th>
<th>Recommended Hook</th>
</tr>
<tr>
<td>

**Reading Data**

- Fetching user profiles
- Loading settings
- Checking status
- GET-like operations

</td>
<td>

```typescript
useTauriQuery<T, E>();
```

</td>
</tr>
<tr>
<td>

**Modifying Data**

- Creating records
- Updating information
- Deleting resources
- POST/PUT/DELETE operations

</td>
<td>

```typescript
useTauriMutation<T, E>();
```

</td>
</tr>
</table>

#### 2️⃣ Error Handling in Rust

Always return `Result<T, String>` for proper error handling:

```rust
#[tauri::command]
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("Cannot divide by zero".to_string())
    } else {
        Ok(a / b)
    }
}
```

#### 3️⃣ Type Safety

Leverage TypeScript generics for both success and error types:

```typescript
// Success type: User object, Error type: string
const { data, error } = useTauriQuery<User, string>();

// Success type: number, Error type: custom ApiError
const { data, error } = useTauriMutation<number, ApiError>();
```

#### 4️⃣ Async Operations

For long-running operations, always use `async` functions:

```rust
#[tauri::command]
async fn process_large_file(path: String) -> Result<String, String> {
    // Keeps UI responsive
    tokio::time::sleep(tokio::time::Duration::from_secs(5)).await;

    match std::fs::read_to_string(&path) {
        Ok(contents) => Ok(format!("Processed {} bytes", contents.len())),
        Err(e) => Err(format!("Failed to read file: {}", e))
    }
}
```

#### 5️⃣ Reset States

Clear states when appropriate:

```typescript
const { mutationAsync, reset } = useTauriMutation<string, string>();

const handleSuccess = async () => {
	await mutationAsync('create_user', { name });
	reset(); // Clear hook states
	setName(''); // Clear form state
};
```

---

### 🎯 Complete Example

Here's a full working example showing the entire flow from Rust backend to React frontend:

#### Rust Backend (`src-tauri/src/lib.rs`)

```rust
use rand::Rng;

#[tauri::command]
async fn check_system_health() -> Result<String, String> {
    // Simulate async check
    tokio::time::sleep(tokio::time::Duration::from_secs(2)).await;

    let mut rng = rand::thread_rng();
    let is_healthy = rng.gen_bool(0.8); // 80% chance of success

    if is_healthy {
        Ok("All systems operational".to_string())
    } else {
        Err("System degraded".to_string())
    }
}

// Register the command
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            check_system_health,
            // Add more commands here
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

#### React Frontend Component

```typescript
import { useEffect } from 'react';
import { useTauriQuery } from './hooks/useTauriQuery';

function SystemMonitor() {
  const {
    data,
    error,
    loading,
    isRefetching,
    queryAsync,
    refetch
  } = useTauriQuery<string, string>();

  useEffect(() => {
    // Run initial health check on mount
    queryAsync('check_system_health');
  }, []);

  return (
    <div className="monitor">
      <h2>System Health Monitor</h2>

      {/* Loading State */}
      {loading && !isRefetching && (
        <div className="spinner">Checking system health...</div>
      )}

      {/* Refetching State */}
      {isRefetching && (
        <div className="badge">Refreshing status...</div>
      )}

      {/* Error State */}
      {error && (
        <div className="alert alert-error">
          ❌ {error}
        </div>
      )}

      {/* Success State */}
      {data && (
        <div className="alert alert-success">
          ✅ {data}
        </div>
      )}

      {/* Actions */}
      <button
        onClick={refetch}
        disabled={loading}
        className="btn-primary"
      >
        {loading ? 'Checking...' : 'Recheck Status'}
      </button>
    </div>
  );
}

export default SystemMonitor;
```

---

### 📚 Hook API Reference

#### `useTauriQuery<T, E>`

| Return Value   | Type                                                               | Description                 |
| -------------- | ------------------------------------------------------------------ | --------------------------- |
| `data`         | `T \| null`                                                        | Successful response data    |
| `error`        | `E \| null`                                                        | Error response              |
| `isError`      | `boolean`                                                          | Error occurred flag         |
| `loading`      | `boolean`                                                          | Initial query loading state |
| `isRefetching` | `boolean`                                                          | Refetch loading state       |
| `queryAsync`   | `(command: string, params?: Record<string, any>) => Promise<void>` | Execute query               |
| `refetch`      | `() => Promise<void>`                                              | Re-run last query           |
| `reset`        | `() => void`                                                       | Clear all states            |

#### `useTauriMutation<T, E>`

| Return Value    | Type                                                               | Description              |
| --------------- | ------------------------------------------------------------------ | ------------------------ |
| `data`          | `T \| null`                                                        | Successful response data |
| `error`         | `E \| null`                                                        | Error response           |
| `isError`       | `boolean`                                                          | Error occurred flag      |
| `loading`       | `boolean`                                                          | Mutation loading state   |
| `mutationAsync` | `(command: string, params?: Record<string, any>) => Promise<void>` | Execute mutation         |
| `reset`         | `() => void`                                                       | Clear all states         |

---

---

## 📦 Building & Distribution

Build your application for multiple platforms with a single command.

### 🏗️ Build Command

```bash
make build
# or
bun run tauri build
```

After building, find your distributable files in `src-tauri/target/release/bundle/`

---

### 🐧 Linux Installation

Tauri generates multiple package formats for broad Linux compatibility:

#### Debian/Ubuntu (.deb)

```bash
sudo dpkg -i src-tauri/target/release/bundle/deb/tauri-test-app_0.1.0_amd64.deb
```

**Fix dependency issues (if any):**

```bash
sudo apt-get install -f
```

**Uninstall:**

```bash
sudo apt remove tauri-test-app
# or
sudo dpkg -r tauri-test-app
```

#### Red Hat/Fedora (.rpm)

```bash
sudo rpm -i src-tauri/target/release/bundle/rpm/tauri-test-app-0.1.0-1.x86_64.rpm
```

**Uninstall:**

```bash
sudo rpm -e tauri-test-app
# or
sudo dnf remove tauri-test-app
```

#### Universal Linux (.AppImage)

No installation required! Just make it executable and run:

```bash
# Make executable
chmod +x src-tauri/target/release/bundle/appimage/tauri-test-app_0.1.0_amd64.AppImage

# Run directly
./src-tauri/target/release/bundle/appimage/tauri-test-app_0.1.0_amd64.AppImage
```

**Advantages:**

- ✅ Works on any Linux distribution
- ✅ No installation required
- ✅ Portable - run from USB drives
- ✅ No permission issues

**Remove:**

```bash
rm src-tauri/target/release/bundle/appimage/tauri-test-app_0.1.0_amd64.AppImage
```

---

### 🪟 Windows Installation

Find the `.msi` installer in `src-tauri/target/release/bundle/msi/`

**Install:**

- Double-click the `.msi` file
- Follow the installation wizard

**Uninstall:**

1. Open **Settings** → **Apps** → **Installed apps**
2. Find "tauri-test-app"
3. Click **Uninstall**

---

### 🍎 macOS Installation

Find the `.dmg` file in `src-tauri/target/release/bundle/dmg/`

**Install:**

1. Double-click the `.dmg` file
2. Drag the app to the **Applications** folder

**Uninstall:**

1. Open **Finder** → **Applications**
2. Drag "tauri-test-app" to **Trash**
3. Empty Trash

---

## ⚠️ Known Issues

### GTK/GIO Module Errors (Linux)

**Problem:** When running `bun run tauri dev`, you may encounter errors related to GTK and GIO modules.

**Solutions:**

1. **Use the Makefile** (recommended):

    ```bash
    make dev
    ```

    The Makefile automatically unsets problematic environment variables.

2. **Use your system terminal** instead of VS Code's integrated terminal:
    - VS Code snap packages can cause conflicts
    - Open an external terminal and run commands there

3. **Manual environment cleanup**:
    ```bash
    unset GTK_PATH GTK_EXE_PREFIX GIO_MODULE_DIR GSETTINGS_SCHEMA_DIR
    bun run tauri dev
    ```

### UI Freezing During Operations

**Problem:** Loading states don't show, UI becomes unresponsive.

**Solution:** Ensure your Rust commands use `async` with `tokio`:

```rust
// ❌ Wrong - blocks UI
#[tauri::command]
fn slow_operation() -> String {
    std::thread::sleep(std::time::Duration::from_secs(5));
    "Done".to_string()
}

// ✅ Correct - keeps UI responsive
#[tauri::command]
async fn slow_operation() -> String {
    tokio::time::sleep(tokio::time::Duration::from_secs(5)).await;
    "Done".to_string()
}
```

---

## 📚 Resources

### Official Documentation

- 📖 [Tauri Documentation](https://tauri.app/develop/)
- ⚛️ [React Documentation](https://react.dev)
- 🦀 [Rust Book](https://doc.rust-lang.org/book/)
- 📘 [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Useful Links

- 🔧 [Tauri Commands Guide](https://tauri.app/develop/calling-rust/)
- 🎣 [TanStack Query](https://tanstack.com/query/latest) (inspiration for hooks)
- ⚡ [Vite Documentation](https://vitejs.dev)

### Community

- 💬 [Tauri Discord](https://discord.gg/tauri)
- 🐙 [GitHub Issues](https://github.com/tauri-apps/tauri/issues)

---

<div align="center">

### 🌟 Happy Building!

Made with ❤️ using Tauri, React, and Rust

**[⬆ Back to Top](#-tauri--react--typescript)**

</div>
