# Use Ubuntu as base for Android SDK compatibility
FROM ubuntu:22.04

# Avoid interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive

# Install system dependencies
RUN apt-get update && apt-get install -y \
    curl \
    wget \
    git \
    openjdk-11-jdk \
    unzip \
    python3 \
    python3-pip \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Set Java environment variables
ENV JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64
ENV PATH=$PATH:$JAVA_HOME/bin

# Install Node.js 18.x
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
    && apt-get install -y nodejs

# Install Android SDK
ENV ANDROID_SDK_ROOT=/opt/android-sdk
ENV ANDROID_HOME=$ANDROID_SDK_ROOT
ENV PATH=$PATH:$ANDROID_SDK_ROOT/cmdline-tools/latest/bin:$ANDROID_SDK_ROOT/platform-tools:$ANDROID_SDK_ROOT/build-tools/33.0.0

# Download and install Android command line tools
RUN wget -q https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip -O android-tools.zip \
    && unzip -q android-tools.zip -d $ANDROID_SDK_ROOT \
    && mkdir -p $ANDROID_SDK_ROOT/cmdline-tools/latest \
    && mv $ANDROID_SDK_ROOT/cmdline-tools/* $ANDROID_SDK_ROOT/cmdline-tools/latest/ \
    && rm android-tools.zip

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
    && npm install

# Copy source code
COPY . .

# Create non-root user
RUN useradd -m -u 1000 developer \
    && chown -R developer:developer /app
USER developer

# Expose ports for Expo and Metro bundler
EXPOSE 8081 19000 19001 19002

# Start Expo development server
CMD ["npm", "start"]
