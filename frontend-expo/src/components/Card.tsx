import React, { PropsWithChildren } from "react";
import { View, ViewProps } from "react-native";

export default function Card({ children, style, ...rest }: PropsWithChildren<ViewProps>) {
  return (
    <View
      style={[
        {
          borderRadius: 16,
          padding: 16,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 12,
          elevation: 3,
          marginVertical: 8
        },
        style
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
