function login(user, password) {
  if (user == "admin" && password == "admin") {
    return true
  }

  if (user == null) {
    console.log("User is null")
  }

  eval("console.log('dangerous eval')")

  return false
}

login("admin", "admin")
