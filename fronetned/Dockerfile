# Use Node.js 24 Ubuntu for Android SDK compatibility
FROM node:24-bookworm
# Avoid interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive
ENV ELECTRON_EXTRA_ARGS=--no-sandbox
ENV CHROME_DEVEL_SANDBOX=""

# Install system dependencies
RUN apt-get update && apt-get install -y \
    curl \
    wget \
    git \
    openjdk-17-jdk \
    unzip \
    python3 \
    python3-pip \
    build-essential \
    libgtk-3-0 \
    libx11-xcb1 \
    libxss1 \
    libasound2 \
    libatk1.0-0 \
    libdrm2 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    libgbm1 \
    libxkbcommon0 \
    && rm -rf /var/lib/apt/lists/*

# Set Java environment variables
ENV JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
ENV PATH=$PATH:$JAVA_HOME/bin

# Install Android SDK
ENV ANDROID_SDK_ROOT=/opt/android-sdk
ENV ANDROID_HOME=$ANDROID_SDK_ROOT
ENV PATH=$PATH:$ANDROID_SDK_ROOT/cmdline-tools/latest/bin:$ANDROID_SDK_ROOT/platform-tools:$ANDROID_SDK_ROOT/build-tools/33.0.0

# Download and install Android command line tools
RUN wget -q https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip -O android-tools.zip

RUN mkdir -p $ANDROID_SDK_ROOT/cmdline-tools

RUN unzip -q android-tools.zip -d $ANDROID_SDK_ROOT/cmdline-tools

RUN mv $ANDROID_SDK_ROOT/cmdline-tools/cmdline-tools $ANDROID_SDK_ROOT/cmdline-tools/latest

RUN rm -f android-tools.zip

# Install Android SDK components
RUN yes | sdkmanager --licenses \
    && sdkmanager "platforms;android-33" "build-tools;33.0.0" "platform-tools"

# Accept licenses automatically
RUN yes | sdkmanager --licenses

# Set up working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Expo CLI and project dependencies
RUN npm install -g @expo/cli \
    && npm install \
    && rm -rf node_modules/@react-native/dev-tools \
    && rm -rf node_modules/react-native-devtools

# Create non-root user with available UID
RUN useradd -m -u 999 developer \
    && chown -R developer:developer /app
USER developer

# Expose ports for Expo and Metro bundler
EXPOSE 8081 19000 19001 19002

# Start Expo development server
CMD sh -c "npm install && find /home/developer/.cache/dotslash -name chrome-sandbox -exec rm -f {} \; 2>/dev/null; npm start"
