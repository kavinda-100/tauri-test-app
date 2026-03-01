

// mutation example
#[tauri::command]
fn greet(name: &str) -> Result<String, String> {
    if name.is_empty() {
        Err("Name cannot be empty.".to_string())
    } else {
        Ok(format!("Hello, {}! You've been greeted from Rust!", name))
    }
}

// quey example
#[tauri::command]
fn test_success_and_error() -> Result<String, String> {
    // randomly simulate success or error for demonstration purposes
    let random_number = rand::random::<u8>() % 2;
    
    // Simulate a successful operation
    let success = random_number == 1; // 50% chance of success or error

    if success {
        Ok("Operation was successful!".to_string())
    } else {
        Err("An error occurred during the operation.".to_string())
    }
}

// quey example
#[tauri::command]
fn test_refetch() -> Result<String, String> {

    // Simulate a change in data that would require a refetch
    let date = std::time::SystemTime::now();
    let now = date.duration_since(std::time::UNIX_EPOCH);

    match now {
        Ok(n) => Ok(format!("Current timestamp: {}", n.as_secs())),
        Err(_) => Err("System time is before UNIX EPOCH!".to_string()),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, test_success_and_error, test_refetch])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
