import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { ActivityIndicator, Button, Image, StyleSheet, Text, View } from 'react-native';

const BACKEND_URL = 'http://192.168.1.6:5000/identify';

type IdentifiedStar = {
  name: string;
  ra: number;
  dec: number;
  magnitude: number;
};

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [stars, setStars] = useState<IdentifiedStar[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to use the camera</Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      if (photo) {
        setPhotoUri(photo.uri);
        sendToBackend(photo.uri);
      }
    }
  };

  const sendToBackend = async (uri: string) => {
    setLoading(true);
    setErrorMsg(null);
    setStars(null);

    try {
      const formData = new FormData();
      formData.append('photo', {
        uri: uri,
        name: 'sky.jpg',
        type: 'image/jpeg',
      } as any);

      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await response.json();
      setStars(data.stars ?? []);
    } catch (err) {
      setErrorMsg('Could not reach the backend. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  if (photoUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.preview} />

        {loading && (
          <View style={styles.resultsBox}>
            <ActivityIndicator color="white" />
            <Text style={styles.message}>Identifying stars...</Text>
          </View>
        )}

        {errorMsg && (
          <View style={styles.resultsBox}>
            <Text style={styles.message}>{errorMsg}</Text>
          </View>
        )}

        {stars && (
          <View style={styles.resultsBox}>
            {stars.length === 0 ? (
              <Text style={styles.message}>No stars identified.</Text>
            ) : (
              stars.map((star, i) => (
                <Text key={i} style={styles.starText}>
                  {star.name} — magnitude {star.magnitude}
                </Text>
              ))
            )}
          </View>
        )}

        <Button
          title="Take another"
          onPress={() => {
            setPhotoUri(null);
            setStars(null);
            setErrorMsg(null);
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back" ref={cameraRef}>
        <View style={styles.buttonContainer}>
          <Button title="Capture Sky" onPress={takePicture} />
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  message: {
    textAlign: 'center',
    paddingVertical: 6,
    color: 'white',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  preview: {
    flex: 1,
  },
  resultsBox: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 12,
  },
  starText: {
    color: 'white',
    fontSize: 16,
    paddingVertical: 2,
  },
});