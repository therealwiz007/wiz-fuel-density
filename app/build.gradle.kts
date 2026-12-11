plugins {
    id("com.android.application")
}

android {
    namespace = "com.wizlabs.fueldensity"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.wizlabs.fueldensity"
        minSdk = 26
        targetSdk = 36
        versionCode = 12
        versionName = "2.1.0"
    }

    buildFeatures { buildConfig = true }

    signingConfigs {
        create("release") {
            // CI supplies the keystore; local release builds without it stay unsigned.
            System.getenv("RELEASE_STORE_FILE")?.let { storeFile = file(it) }
            storePassword = System.getenv("KEYSTORE_PASSWORD")
            keyAlias = System.getenv("KEY_ALIAS")
            keyPassword = System.getenv("KEY_PASSWORD")
        }
    }

    buildTypes {
        release {
            if (System.getenv("RELEASE_STORE_FILE") != null) signingConfig = signingConfigs.getByName("release")
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.core:core:1.15.0")
    implementation("androidx.fragment:fragment:1.8.9")
    // Installs the baseline profile on first run (1.4.0 is the cached version).
    implementation("androidx.profileinstaller:profileinstaller:1.4.0")
    implementation("com.google.android.play:app-update:2.1.0")
    implementation("com.google.android.play:review:2.0.2")
    // The ad SDK used to lift these; without it the offline cache needs explicit versions that have jars.
    implementation("org.jetbrains.kotlin:kotlin-stdlib:1.9.24")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
    testImplementation("junit:junit:4.13.2")
}
