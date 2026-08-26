/*

Workshop 9.2: Data Storage
Task:
Define an interface StorageService with methods save(data: string) and load(): string.
Implement CloudStorage and LocalStorage.
In a main function, use a variable of type StorageService to switch between cloud and local without changing the calling code.

*/

class CloudStorage implements StorageService {
    save(data: string): void {
        console.log(`Saving data to the cloud: ${data}`);
    }
    load(): string {
        return "Data loaded from the cloud";
    }
}

class LocalStorage implements StorageService {
    save(data: string): void {
        console.log(`Saving data locally: ${data}`);
    }
    load(): string {
        return "Data loaded from local storage";
    }
}

interface StorageService {
    save(data: string): void;
    load(): string;
}

function main() {
    let storageService: StorageService;

    // Use CloudStorage
    storageService = new CloudStorage();
    storageService.save("Cloud Data");
    console.log(storageService.load());

    // Switch to LocalStorage
    storageService = new LocalStorage();
    storageService.save("Local Data");
    console.log(storageService.load());
}

main();