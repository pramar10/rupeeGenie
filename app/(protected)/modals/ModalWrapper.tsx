import {
  View,
  Text,
  TouchableWithoutFeedback,
  Modal,
  Pressable,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const ModalWrapper = ({ children, openModal, closeHandler }) => {
  return (
    <Modal
      visible={openModal}
      onRequestClose={closeHandler}
      animationType='slide'
      transparent
    >
      <SafeAreaView
        style={{
          flex: 1,
          rowGap: 10,
        }}
      >
        <Pressable
          onPress={closeHandler}
          style={{ flex: 1, backgroundColor: "#0A0F1440" }}
        />
        <View style={{ flex: 1 }}>{children}</View>
      </SafeAreaView>
    </Modal>
  );
};

export default ModalWrapper;
